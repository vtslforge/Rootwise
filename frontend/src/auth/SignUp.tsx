import { useState, type SubmitEvent } from "react";
import { Link, useNavigate } from "react-router";
import { authClient } from "../lib/auth.client";

const SignUp = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { error } = await authClient.signUp.email({
        name,
        email,
        password,
      });

      if (error) {
        setError(error.message ?? "Unable to create account");
        return;
      }

      navigate("/dashboard");
    } catch {
      setError("Unable to connect to server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

      return (
    <main className="flex h-dvh w-full overflow-hidden bg-stone-50">
      {/* left image panel (placeholder), hidden on small screens */}
      <div className="hidden w-1/2 bg-emerald-600 md:flex" />

      {/* right form panel */}
      <div className="flex min-h-0 flex-1 overflow-y-auto p-6 md:p-12">
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6">
          {/* form block, centered in the available space */}
          <div className="flex flex-1 flex-col justify-center gap-6">
            <div className="flex flex-col gap-1">
              <p className="text-sm text-gray-700">Sign up to</p>
              <h1 className="font-serif text-3xl leading-tight text-gray-900 md:text-5xl">
                Where Knowledge Comes Alive
              </h1>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <label htmlFor="name" className="sr-only">
                Full name
              </label>
              <input
                id="name"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter full name"
                required
                className="w-full rounded-lg bg-stone-200/60 px-4 py-3 text-sm text-gray-900 placeholder-gray-500 outline-none transition focus:ring-2 focus:ring-emerald-600/40"
              />

              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email"
                required
                className="w-full rounded-lg bg-stone-200/60 px-4 py-3 text-sm text-gray-900 placeholder-gray-500 outline-none transition focus:ring-2 focus:ring-emerald-600/40"
              />

              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <div className="flex items-center rounded-lg bg-stone-200/60 transition focus-within:ring-2 focus-within:ring-emerald-600/40">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create password (min 8 characters)"
                  minLength={8}
                  required
                  className="flex-1 bg-transparent px-4 py-3 text-sm text-gray-900 placeholder-gray-500 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="px-4 text-xs font-medium text-emerald-700 hover:text-emerald-900"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg bg-red-50 px-4 py-2 text-xs text-red-700"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center rounded-lg bg-emerald-700 px-4 py-3 text-sm font-medium text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Creating account..." : "Create account"}
              </button>

              <p className="flex items-center gap-1 text-xs text-gray-600">
                Already have an account?
                <Link
                  to="/signin"
                  className="font-medium text-emerald-700 hover:underline"
                >
                  Sign in
                </Link>
              </p>

              <p className="text-xs text-gray-500">
                By creating an account, you agree to our Terms of Service and
                Privacy Policy.
              </p>
            </form>
          </div>

          {/* brand footer */}
          <div className="flex items-center gap-3">
            <img src="/logo/rootwise.svg" alt="Rootwise logo" className="h-8 w-auto" />
            <span className="text-xl font-semibold text-gray-900">Rootwise</span>
            <p className="hidden text-xs leading-tight text-gray-600 sm:flex sm:flex-col">
              <span>Shared knowledge for</span>
              <span>a growing future.</span>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default SignUp;