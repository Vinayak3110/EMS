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
    <div style={{ maxWidth: 600, margin: "2rem auto", fontFamily: "sans-serif" }}>
      <h2>Employee Management</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <input name="firstName" placeholder="First Name" value={form.firstName} onChange={handleChange} required />
        <input name="lastName" placeholder="Last Name" value={form.lastName} onChange={handleChange} required />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input name="contact" placeholder="Contact" value={form.contact} onChange={handleChange} required />
        <input name="designation" placeholder="Designation" value={form.designation} onChange={handleChange} required />
        <button type="submit">{editingId ? "Update" : "Add"} Employee</button>
        {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ firstName: "", lastName: "", email: "", contact: "", designation: "" }); }}>Cancel</button>}
      </form>
      <table border="1" cellPadding="8" style={{ width: "100%" }}>
        <thead>
          <tr>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Contact</th>
            <th>Designation</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp._id}>
              <td>{emp.firstName}</td>
              <td>{emp.lastName}</td>
              <td>{emp.email}</td>
              <td>{emp.contact}</td>
              <td>{emp.designation}</td>
              <td>
                <button onClick={() => handleEdit(emp)}>Edit</button>
                <button onClick={() => handleDelete(emp._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeApp;
