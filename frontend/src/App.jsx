import { NavLink, Routes, Route } from "react-router-dom";
import Students from "./pages/Students";
import Courses from "./pages/Courses";
import Enrollments from "./pages/Enrollments";

export default function App() {
  const link = ({ isActive }) =>
    "px-3 py-2 rounded-xl text-sm font-semibold " + (isActive ? "bg-black text-white" : "hover:bg-gray-100");

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-5xl p-6 space-y-6">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-black">Enrollment System</h1>
          <nav className="flex gap-2">
            <NavLink to="/" end className={link}>Students</NavLink>
            <NavLink to="/courses" className={link}>Courses</NavLink>
            <NavLink to="/enrollments" className={link}>Enrollments</NavLink>
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<Students />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/enrollments" element={<Enrollments />} />
        </Routes>
      </div>
    </div>
  );
}