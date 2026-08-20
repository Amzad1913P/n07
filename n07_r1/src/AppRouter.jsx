//AppRouter.jsx-->
import { Routes, Route } from "react-router-dom";
import App from "./App.jsx";           // home page
import CSELibrary from "./o_courses.jsx"; // course selection
import { courses } from "./courses.js";
import Login from "./login.jsx";
import Signup from "./signup.jsx";
export default function AppRouter() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<App />} />
      <Route path="/courses" element={<CSELibrary />} />
      <Route path="/signup" element={<Signup />} />

      {/* Dynamically create routes for each course */}
      {Object.entries(courses).map(([path, course]) => (
        <Route key={path} path={`/${path}`} element={<course.component />} />
      ))}
    </Routes>
  );
}
