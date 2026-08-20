import { Routes, Route } from "react-router-dom";
import App from "./App.jsx";
import CSELibrary from "./o_courses.jsx";
import { courses } from "./courses.js";
import Login from "./login.jsx";
import Signup from "./signup.jsx";

export default function AppRouter() {
  const isLoggedIn = localStorage.getItem("careerpath_loggedin");

  return (
    <Routes>
      {/* Always allow direct access to login + signup */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* 
        If logged in → show Home (App)
        If NOT logged in → show Login page 
      */}
      <Route path="/" element={isLoggedIn ? <App /> : <Login />} />

      {/* Courses page should also be protected */}
      <Route path="/courses" element={isLoggedIn ? <CSELibrary /> : <Login />} />

      {/* Dynamic course routes */}
      {Object.entries(courses).map(([path, course]) => (
        <Route
          key={path}
          path={`/${path}`}
          element={isLoggedIn ? <course.component /> : <Login />}
        />
      ))}
    </Routes>
  );
}
