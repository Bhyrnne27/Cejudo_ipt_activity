import { useEffect, useState } from "react";
import { api } from "../api";
import Input from "../components/Input";
import Button from "../components/Button";

const empty = { code: "", title: "", units: 3 };

export default function Courses() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [err, setErr] = useState("");

  async function refresh() {
    setErr("");
    try { setItems(await api.listCourses()); }
    catch (e) { setErr(String(e.message || e)); }
  }
  useEffect(() => { refresh(); }, []);

  function startEdit(c) {
    setEditingId(c.id);
    setForm({ code: c.code, title: c.title, units: c.units });
  }
  function cancelEdit() { setEditingId(null); setForm(empty); }

  async function submit(e) {
    e.preventDefault();
    setErr("");
    try {
      const payload = { ...form, units: Number(form.units) };
      if (editingId) await api.updateCourse(editingId, payload);
      else await api.createCourse(payload);
      cancelEdit();
      await refresh();
    } catch (e) {
      setErr(String(e.message || e));
    }
  }

  async function remove(id) {
    if (!confirm("Delete this course?")) return;
    setErr("");
    try { await api.deleteCourse(id); await refresh(); }
    catch (e) { setErr(String(e.message || e)); }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">Courses</h2>
      {err && <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm">{err}</div>}

      <form onSubmit={submit} className="rounded-2xl border p-4 space-y-3">
        <div className="grid gap-3 md:grid-cols-3">
          <Input label="Code" value={form.code} onChange={(e)=>setForm({...form, code:e.target.value})} required />
          <Input label="Title" value={form.title} onChange={(e)=>setForm({...form, title:e.target.value})} required />
          <Input label="Units" type="number" min="1" value={form.units} onChange={(e)=>setForm({...form, units:e.target.value})} required />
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
              <th className="p-3 text-left">Code</th>
              <th className="p-3 text-left">Title</th>
              <th className="p-3 text-left">Units</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((c) => (
              <tr key={c.id} className="border-t">
                <td className="p-3">{c.code}</td>
                <td className="p-3">{c.title}</td>
                <td className="p-3">{c.units}</td>
                <td className="p-3 flex gap-2">
                  <Button variant="ghost" onClick={() => startEdit(c)}>Edit</Button>
                  <Button variant="danger" onClick={() => remove(c.id)}>Delete</Button>
                </td>
              </tr>
            ))}
            {items.length === 0 && <tr><td className="p-3" colSpan="4">No courses yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}