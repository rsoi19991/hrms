import React, { useEffect, useState } from "react";
import API from "../api";

function AttendanceForm({ refresh }) {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    employee: "",
    date: "",
    status: "Present"
  });

  // Get today's date (YYYY-MM-DD format)
  const today = new Date().toISOString().split("T")[0];

  // Fetch employees
  useEffect(() => {
    API.get("employees/")
      .then(res => setEmployees(res.data))
      .catch(err => console.error("Error fetching employees"));
  }, []);

  // Handle input change
  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle submit
  const handleSubmit = e => {
    e.preventDefault();

    // Extra safety check for future date
    if (form.date > today) {
      alert("Future date attendance not allowed");
      return;
    }

    API.post("attendance/", form)
      .then(() => {
        alert("Attendance Marked Successfully");

        // Reset form
        setForm({
          employee: "",
          date: "",
          status: "Present"
        });

        refresh();
      })
      .catch(() => alert("Error: Duplicate or Invalid Entry"));
  };

  return (
    <div className="card">
      <h2>Mark Attendance</h2>

      <form onSubmit={handleSubmit} className="flex">
        {/* Employee Dropdown */}
        <select
          name="employee"
          value={form.employee}
          onChange={handleChange}
          required
        >
          <option value="">Select Employee</option>
          {employees.map(emp => (
            <option key={emp.id} value={emp.id}>
              {emp.full_name}
            </option>
          ))}
        </select>

        {/* Date Input */}
        <input
          type="date"
          name="date"
          value={form.date}
          max={today}
          onChange={handleChange}
          required
        />

        {/* Status Dropdown */}
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
        </select>

        {/* Submit Button */}
        <button type="submit">Mark</button>
      </form>
    </div>
  );
}

export default AttendanceForm;