import { useNavigate } from "react-router";
import { authClient } from "../lib/auth.client";

const Navbar = () => {
  const navigate = useNavigate();
  const { data: session, isPending } = authClient.useSession();

  async function handleSignOut(): Promise<void> {
    await authClient.signOut();
    navigate("/signin", { replace: true });
  }

  return (
    <nav className="fixed inset-x-0 top-0 flex h-12 items-center justify-between border-b bg-amber-200 px-4">
      {isPending ? (
        "loading"
      ) : session ? (
        <>
          <p>Hello {session.user.name}</p>
          <button onClick={handleSignOut}>Sign out</button>
        </>
      ) : (
        <>
          <p>Welcome</p>
          <button onClick={() => navigate("/signin")}>Sign in</button>
        </>
      )}
      <button>Profile</button>
    </nav>
  );
};

export default Navbar;
