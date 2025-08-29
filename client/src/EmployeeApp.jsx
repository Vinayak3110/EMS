import React, { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/employee";

function EmployeeApp() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    contact: "",
    designation: "",
  });
  const [editingId, setEditingId] = useState(null);

  // Fetch all employees
  const fetchEmployees = async () => {
    const res = await fetch(`${API_URL}/all`);
    const data = await res.json();
    setEmployees(data.result || []);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Handle form input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add or update employee
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await fetch(`${API_URL}/update/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } else {
      await fetch(`${API_URL}/store`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }
    setForm({ firstName: "", lastName: "", email: "", contact: "", designation: "" });
    setEditingId(null);
    fetchEmployees();
  };

  // Edit employee
  const handleEdit = (emp) => {
    setForm(emp);
    setEditingId(emp._id);
  };

  // Delete employee
  const handleDelete = async (id) => {
    await fetch(`${API_URL}/delete/${id}`, { method: "DELETE" });
    fetchEmployees();
  };

  return (
    <div style={{ maxWidth: 700, margin: "2rem auto", fontFamily: "'Segoe UI', Arial, sans-serif", background: "#f8fafc", borderRadius: 16, boxShadow: "0 4px 24px #0001", padding: 32 }}>
      <h2 style={{ textAlign: "center", color: "#1976d2", letterSpacing: 1, marginBottom: 24 }}>Employee Management</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 28, background: "#fff", padding: 20, borderRadius: 10, boxShadow: "0 2px 8px #0001" }}>
        <input name="firstName" placeholder="First Name" value={form.firstName} onChange={handleChange} required style={{ flex: 1, minWidth: 120, padding: 8, borderRadius: 6, border: "1px solid #bdbdbd" }} />
        <input name="lastName" placeholder="Last Name" value={form.lastName} onChange={handleChange} required style={{ flex: 1, minWidth: 120, padding: 8, borderRadius: 6, border: "1px solid #bdbdbd" }} />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required style={{ flex: 2, minWidth: 180, padding: 8, borderRadius: 6, border: "1px solid #bdbdbd" }} />
        <input name="contact" placeholder="Contact" value={form.contact} onChange={handleChange} required style={{ flex: 1, minWidth: 120, padding: 8, borderRadius: 6, border: "1px solid #bdbdbd" }} />
        <input name="designation" placeholder="Designation" value={form.designation} onChange={handleChange} required style={{ flex: 1, minWidth: 120, padding: 8, borderRadius: 6, border: "1px solid #bdbdbd" }} />
        <button type="submit" style={{ background: "#1976d2", color: "#fff", border: "none", borderRadius: 6, padding: "8px 18px", fontWeight: 600, cursor: "pointer", marginLeft: 8 }}>{editingId ? "Update" : "Add"} Employee</button>
        {editingId && <button type="button" style={{ background: "#bdbdbd", color: "#333", border: "none", borderRadius: 6, padding: "8px 18px", fontWeight: 600, cursor: "pointer" }} onClick={() => { setEditingId(null); setForm({ firstName: "", lastName: "", email: "", contact: "", designation: "" }); }}>Cancel</button>}
      </form>
      <div style={{ overflowX: "auto", background: "#fff", borderRadius: 10, boxShadow: "0 2px 8px #0001" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 16 }}>
          <thead style={{ background: "#1976d2" }}>
            <tr>
              <th style={{ color: "#fff", padding: 12, fontWeight: 600 }}>First Name</th>
              <th style={{ color: "#fff", padding: 12, fontWeight: 600 }}>Last Name</th>
              <th style={{ color: "#fff", padding: 12, fontWeight: 600 }}>Email</th>
              <th style={{ color: "#fff", padding: 12, fontWeight: 600 }}>Contact</th>
              <th style={{ color: "#fff", padding: 12, fontWeight: 600 }}>Designation</th>
              <th style={{ color: "#fff", padding: 12, fontWeight: 600 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp._id} style={{ borderBottom: "1px solid #e0e0e0", background: "#f9f9f9" }}>
                <td style={{ padding: 10 }}>{emp.firstName}</td>
                <td style={{ padding: 10 }}>{emp.lastName}</td>
                <td style={{ padding: 10 }}>{emp.email}</td>
                <td style={{ padding: 10 }}>{emp.contact}</td>
                <td style={{ padding: 10 }}>{emp.designation}</td>
                <td style={{ padding: 10 }}>
                  <button onClick={() => handleEdit(emp)} style={{ background: "#ffb300", color: "#fff", border: "none", borderRadius: 5, padding: "6px 12px", marginRight: 6, cursor: "pointer", fontWeight: 500 }}>Edit</button>
                  <button onClick={() => handleDelete(emp._id)} style={{ background: "#e53935", color: "#fff", border: "none", borderRadius: 5, padding: "6px 12px", cursor: "pointer", fontWeight: 500 }}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default EmployeeApp;
