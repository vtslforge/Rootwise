import { Navigate, Outlet } from "react-router";
import { authClient } from "../lib/auth.client";

const ProtectedRoute = () => {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return <p>Checking authentication...</p>;
  }

  if (!session) {
    // replace handle when user is not authenticated, redirect to signup page
    return <Navigate to="/signin" replace />;
  }

  // outlet here is used to render the child routes of this protected route. If the user is authenticated, it will render the child components.
  return <Outlet />;
};

export default ProtectedRoute;
