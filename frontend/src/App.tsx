import { Routes, Route, Navigate } from "react-router";
import SignUp from "./auth/SignUp";
import SignIn from "./auth/SignIn";
import AuthLayout from "./auth/AuthLayout";
import ProtectedRoute from "./auth/ProtectedRoute";
import Post from "./createPost/Post";
import Layout from "./Layout";
import Timeline from "./timeline/Timeline";

const App = () => {
  return (
    
    <Routes>
      <Route path="/" element={<Navigate to="/signin" replace />} />
      {/* Authentication routes */}
      <Route element={<AuthLayout />}>
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signin" element={<SignIn />} />
      </Route>

      {/* Protected routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Layout />}>
          <Route path="rootwise" element={<Timeline />} />
          <Route path="post" element={<Post />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default App;
