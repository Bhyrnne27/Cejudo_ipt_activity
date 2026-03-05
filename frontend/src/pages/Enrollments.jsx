import { useEffect, useState } from "react";
import { api } from "../api";
import Button from "../components/Button";

export default function Enrollments() {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [items, setItems] = useState([]);
  const [student, setStudent] = useState("");
  const [course, setCourse] = useState("");
  const [err, setErr] = useState("");

  async function refresh() {
    setErr("");
    try {
      const [s, c, e] = await Promise.all([
        api.listStudents(),
        api.listCourses(),
        api.listEnrollments(),
      ]);
      setStudents(s);
      setCourses(c);
      setItems(e);
    } catch (e) {
      setErr(String(e.message || e));
    }
  }

  useEffect(() => { refresh(); }, []);

  async function create(e) {
    e.preventDefault();
    setErr("");
    try {
      await api.createEnrollment({ student: Number(student), course: Number(course) });
      setStudent(""); setCourse("");
      await refresh();
    } catch (e) {
      setErr(String(e.message || e));
    }
  }

  async function remove(id) {
    if (!confirm("Remove this enrollment?")) return;
    setErr("");
    try { await api.deleteEnrollment(id); await refresh(); }
    catch (e) { setErr(String(e.message || e)); }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">Enrollments</h2>
      {err && <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm">{err}</div>}

      <form onSubmit={create} className="rounded-2xl border p-4 space-y-3">
        <div className="grid gap-3 md:grid-cols-2">
          <label className="block space-y-1">
            <span className="text-sm font-medium">Student</span>
            <select className="w-full rounded-xl border px-3 py-2" value={student} onChange={(e)=>setStudent(e.target.value)} required>
              <option value="">Select…</option>
              {students.map(s => (
                <option key={s.id} value={s.id}>{s.student_no} - {s.last_name}, {s.first_name}</option>
              ))}
            </select>
          </label>

          <label className="block space-y-1">
            <span className="text-sm font-medium">Course</span>
            <select className="w-full rounded-xl border px-3 py-2" value={course} onChange={(e)=>setCourse(e.target.value)} required>
              <option value="">Select…</option>
              {courses.map(c => (
                <option key={c.id} value={c.id}>{c.code} - {c.title}</option>
              ))}
            </select>
          </label>
        </div>
        <Button type="submit">Enroll</Button>
      </form>

      <div className="rounded-2xl border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 text-left">Student</th>
              <th className="p-3 text-left">Course</th>
              <th className="p-3 text-left">Enrolled At</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map(en => (
              <tr key={en.id} className="border-t">
                <td className="p-3">
                  {en.student_detail?.student_no} - {en.student_detail?.last_name}, {en.student_detail?.first_name}
                </td>
                <td className="p-3">
                  {en.course_detail?.code} - {en.course_detail?.title}
                </td>
                <td className="p-3">{en.enrolled_at}</td>
                <td className="p-3">
                  <Button variant="danger" onClick={() => remove(en.id)}>Remove</Button>
                </td>
              </tr>
            ))}
            {items.length === 0 && <tr><td className="p-3" colSpan="4">No enrollments yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}