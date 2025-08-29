import React, { useState, useEffect } from "react";
import { useEmployees } from "../contexts/EmployeeContext";
import { useParams, useNavigate } from "react-router-dom";

function EditEmployee() {
  const { employees, updateEmployee } = useEmployees();
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    contact: "",
    designation: "",
  });

  useEffect(() => {
    const emp = employees.find(e => e._id === id);
    if (emp) setForm(emp);
  }, [employees, id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateEmployee(id, form);
    navigate("/employees");
  };

  return (
    <div style={{ padding: 32 }}>
      <h2>Edit Employee</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 400 }}>
        <input name="firstName" placeholder="First Name" value={form.firstName} onChange={handleChange} required />
        <input name="lastName" placeholder="Last Name" value={form.lastName} onChange={handleChange} required />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input name="contact" placeholder="Contact" value={form.contact} onChange={handleChange} required />
        <input name="designation" placeholder="Designation" value={form.designation} onChange={handleChange} required />
        <button type="submit">Update Employee</button>
      </form>
    </div>
  );
}

export default EditEmployee;
