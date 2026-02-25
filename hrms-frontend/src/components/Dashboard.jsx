import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function Dashboard() {
  const [employees, setEmployees] = useState(null);
  const [attendance, setAttendance] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([
      API.get("employees/"),
      API.get("attendance/")
    ])
      .then(([empRes, attRes]) => {
        setEmployees(empRes.data.length);
        setAttendance(attRes.data.length);
      })
      .catch((err) => {
        console.error("Dashboard API Error:", err);
        setEmployees(0);
        setAttendance(0);
      });
  }, []);

  return (
    <div className="dashboard-wrapper">
      
      {/* Employees Card */}
      <div
        className="dashboard-card blue"
        onClick={() => navigate("/employees")}
      >
        <div className="card-content">
          <div>
            <h4>Total Employees</h4>
            <h2>
              {employees === null ? (
                <span className="mini-loader"></span>
              ) : (
                employees
              )}
            </h2>
          </div>
        </div>
      </div>

      {/* Attendance Card */}
      <div
        className="dashboard-card green"
        onClick={() => navigate("/attendance")}
      >
        <div className="card-content">
          <div>
            <h4>Total Attendance Records</h4>
            <h2>
              {attendance === null ? (
                <span className="mini-loader"></span>
              ) : (
                attendance
              )}
            </h2>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Dashboard;