import path from "node:path";
import { pool } from "../auth/auth.js";
import fs from "node:fs";

type MigrationRow = {
  names: string;
};

// To get the absolute path of migration directory
const migrate_dir = path.join(process.cwd(), "migration");

// create table to track migration changes
const CREATE_MIGRATION_TABLE = `
 CREATE TABLE IF NOT EXISTS migrations (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    names VARCHAR(255) NOT NULL UNIQUE,
    executed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
`;

// Get previously excuted migrations names from the database
async function getExecutedMigrations(): Promise<string[]> {
  const result = await pool.query<MigrationRow>(
    "SELECT names FROM migrations ORDER BY names",
  );

  return result.rows.map((row) => row.names);
}

// Reads the migration directory and retrive all SQL migration files
// sorts the file names according to alphabet so that it execute in correct order
function getMigrationFiles(): string[] {
  return fs
    .readdirSync(migrate_dir)
    .filter((file) => file.endsWith(".sql"))
    .sort();
}

// execute the single migration file
async function runMigration(fileName: string): Promise<void> {
  // read the SQL file content
  const sql = fs.readFileSync(path.join(migrate_dir, fileName), "utf-8");
  const client = await pool.connect();

  try {
    // Starting a transaction
    await client.query("BEGIN");
    await client.query(sql);

    // fileName is inserted into migrations table to track the executed migration
    // FileName is nothing but the name of the SQL file which is unique and sorted in order of execution
    await client.query("INSERT INTO migrations (names) VALUES ($1)", [
      fileName,
    ]);
    await client.query("COMMIT");
    console.log(`migration completed: ${fileName}`);
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

// Main function to run the migration
async function migrate(): Promise<void> {
  // executing the above function to to create migration table
  await pool.query(CREATE_MIGRATION_TABLE);

  // Fetch the getExecutedMigrations function and convert there name into set
  // A Set allows efficient checking of whether a migration has already run.
  const executed = new Set(await getExecutedMigrations());

  // Get all the avilable SQL migration files from the migration directory
  const migrationFile = getMigrationFiles();

  // Find migration files that are not present in the executed Set.
  // These are the migrations that still need to run.
  // here it is filtering the migrationFile array to include only those files that are not in the executed Set.
  const pending = migrationFile.filter((file) => !executed.has(file));

  // if every migration has already executed stop the process
  if (pending.length === 0) {
    console.log("No pending migration");
    return;
  }

  // Execute pending migrations one by one in alphabetical order.
  // await ensures each migration finishes before the next one starts.

  for (const fileName of pending) {
    await runMigration(fileName);
  }

  console.log("All migration completed");
}

// start the migration process
migrate()
  .catch((error) => {
    console.error("Migration failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool.end();
  });
