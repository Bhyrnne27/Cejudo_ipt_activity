const API_BASE = "http://127.0.0.1:8000/api";

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Request failed: ${res.status}`);
  }
  return res.status === 204 ? null : res.json();
}

export const api = {
  // Students
  listStudents: () => request("/students/"),
  createStudent: (data) => request("/students/", { method: "POST", body: JSON.stringify(data) }),
  updateStudent: (id, data) => request(`/students/${id}/`, { method: "PUT", body: JSON.stringify(data) }),
  deleteStudent: (id) => request(`/students/${id}/`, { method: "DELETE" }),

  // Courses
  listCourses: () => request("/courses/"),
  createCourse: (data) => request("/courses/", { method: "POST", body: JSON.stringify(data) }),
  updateCourse: (id, data) => request(`/courses/${id}/`, { method: "PUT", body: JSON.stringify(data) }),
  deleteCourse: (id) => request(`/courses/${id}/`, { method: "DELETE" }),

  // Enrollments
  listEnrollments: () => request("/enrollments/"),
  createEnrollment: (data) => request("/enrollments/", { method: "POST", body: JSON.stringify(data) }),
  deleteEnrollment: (id) => request(`/enrollments/${id}/`, { method: "DELETE" }),
};