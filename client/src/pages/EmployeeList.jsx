import React from "react";
import { useEmployees } from "../contexts/EmployeeContext";
import { Link, useNavigate } from "react-router-dom";

function EmployeeList() {
  const { employees, deleteEmployee, loading } = useEmployees();
  const navigate = useNavigate();

  return (
    <div style={{ padding: 32 }}>
      <h2>Employee List</h2>
      {loading ? (
        <p>Loading...</p>
      ) : employees.length === 0 ? (
        <p>No employees found.</p>
      ) : (
        <table border="1" cellPadding="8" style={{ width: "100%", marginTop: 20 }}>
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
            {employees.map(emp => (
              <tr key={emp._id}>
                <td>{emp.firstName}</td>
                <td>{emp.lastName}</td>
                <td>{emp.email}</td>
                <td>{emp.contact}</td>
                <td>{emp.designation}</td>
                <td>
                  <button onClick={() => navigate(`/edit/${emp._id}`)}>Edit</button>
                  <button onClick={() => deleteEmployee(emp._id)} style={{ marginLeft: 8 }}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <div style={{ marginTop: 24 }}>
        <Link to="/add">Add New Employee</Link>
      </div>
    </div>
  );
}

export default EmployeeList;
