import { useEffect, useState } from "react";
import { api } from "../api";
import Input from "../components/Input";
import Button from "../components/Button";

const empty = { student_no: "", first_name: "", last_name: "", email: "" };

export default function Students() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [err, setErr] = useState("");

  async function refresh() {
    setErr("");
    try {
      setItems(await api.listStudents());
    } catch (e) {
      setErr(String(e.message || e));
    }
  }

  useEffect(() => { refresh(); }, []);

  function startEdit(s) {
    setEditingId(s.id);
    setForm({
      student_no: s.student_no,
      first_name: s.first_name,
      last_name: s.last_name,
      email: s.email,
    });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(empty);
  }

  async function submit(e) {
    e.preventDefault();
    setErr("");
    try {
      if (editingId) await api.updateStudent(editingId, form);
      else await api.createStudent(form);
      cancelEdit();
      await refresh();
    } catch (e) {
      setErr(String(e.message || e));
    }
  }

  async function remove(id) {
    if (!confirm("Delete this student?")) return;
    setErr("");
    try {
      await api.deleteStudent(id);
      await refresh();
    } catch (e) {
      setErr(String(e.message || e));
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">Students</h2>

      {err && <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm">{err}</div>}

      <form onSubmit={submit} className="rounded-2xl border p-4 space-y-3">
        <div className="grid gap-3 md:grid-cols-2">
          <Input label="Student No" value={form.student_no} onChange={(e)=>setForm({...form, student_no:e.target.value})} required />
          <Input label="Email" type="email" value={form.email} onChange={(e)=>setForm({...form, email:e.target.value})} required />
          <Input label="First Name" value={form.first_name} onChange={(e)=>setForm({...form, first_name:e.target.value})} required />
          <Input label="Last Name" value={form.last_name} onChange={(e)=>setForm({...form, last_name:e.target.value})} required />
        </div>
        <div className="flex gap-2">
          <Button type="submit">{editingId ? "Update" : "Create"}</Button>
          {editingId && <Button type="button" variant="ghost" onClick={cancelEdit}>Cancel</Button>}
        </div>
      </form>

      <div className="rounded-2xl border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 text-left">Student No</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((s) => (
              <tr key={s.id} className="border-t">
                <td className="p-3">{s.student_no}</td>
                <td className="p-3">{s.last_name}, {s.first_name}</td>
                <td className="p-3">{s.email}</td>
                <td className="p-3 flex gap-2">
                  <Button variant="ghost" onClick={() => startEdit(s)}>Edit</Button>
                  <Button variant="danger" onClick={() => remove(s.id)}>Delete</Button>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr><td className="p-3" colSpan="4">No students yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}