import React, { createContext, useContext, useEffect, useState } from "react";

const API_URL = "http://localhost:5000/employee";
const EmployeeContext = createContext();

export function useEmployees() {
  return useContext(EmployeeContext);
}

export function EmployeeProvider({ children }) {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch all employees
  const fetchEmployees = async () => {
    setLoading(true);
    const res = await fetch(`${API_URL}/all`);
    const data = await res.json();
    setEmployees(data.result || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Add employee
  const addEmployee = async (emp) => {
    await fetch(`${API_URL}/store`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(emp),
    });
    fetchEmployees();
  };

  // Update employee
  const updateEmployee = async (id, emp) => {
    await fetch(`${API_URL}/update/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(emp),
    });
    fetchEmployees();
  };

  // Delete employee
  const deleteEmployee = async (id) => {
    await fetch(`${API_URL}/delete/${id}`, { method: "DELETE" });
    fetchEmployees();
  };

  return (
    <EmployeeContext.Provider value={{ employees, loading, addEmployee, updateEmployee, deleteEmployee }}>
      {children}
    </EmployeeContext.Provider>
  );
}
