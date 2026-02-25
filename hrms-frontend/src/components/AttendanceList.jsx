import React, { useEffect, useState, useCallback } from "react";
import DataTable from "react-data-table-component";
import API from "../api";

function AttendanceList({ refresh }) {
  const [attendance, setAttendance] = useState([]);
  const [dateFilter, setDateFilter] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchAttendance = useCallback(() => {
    setLoading(true);

    let url = "attendance/";
    if (dateFilter) {
      url += `?date=${dateFilter}`;
    }

    API.get(url)
      .then((res) => setAttendance(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [dateFilter]);

  useEffect(() => {
    fetchAttendance();
  }, [refresh, fetchAttendance]);

  const clearFilter = () => {
    setDateFilter("");
  };

  const columns = [
    {
      name: "Sr No",
      width: "80px",
      cell: (row, index) => index + 1,
    },
    {
      name: "Employee Name",
      selector: (row) => row.employee_name,
      sortable: true,
      grow: 2,
    },
    {
      name: "Date",
      selector: (row) => row.date,
      sortable: true,
    },
    {
      name: "Status",
      cell: (row) => (
        <span
          style={{
            padding: "6px 12px",
            borderRadius: "20px",
            fontSize: "12px",
            fontWeight: "600",
            color: "#fff",
            backgroundColor:
              row.status === "Present" ? "#16a34a" : "#dc2626",
          }}
        >
          {row.status}
        </span>
      ),
    },
  ];

  return (
    <div className="attendance-wrapper">
      <div className="attendance-top">
        <h2>Attendance Records</h2>

        <div className="filter-bar">
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
          />
          <button onClick={fetchAttendance}>Filter</button>
          <button className="clear-btn" onClick={clearFilter}>
            Clear
          </button>
        </div>
      </div>

      <div className="datatable-card">
        <DataTable
          columns={columns}
          data={attendance}
          pagination
          highlightOnHover
          striped
          responsive
          progressPending={loading}   // 🔥 Loader inside table
          persistTableHead
          noDataComponent={
            !loading && (
              <div style={{ padding: "20px" }}>
                No attendance records found.
              </div>
            )
          }
        />
      </div>
    </div>
  );
}

export default AttendanceList;