import React, { useState } from "react";
import AddEmployee from "../components/AddEmployee";
import EmployeeList from "../components/EmployeeList";

function EmployeesPage() {
  const [refresh, setRefresh] = useState(false);

  const reload = () => {
    setRefresh(!refresh);
  };

  return (
    <div>

      {/* Form always visible */}
      <AddEmployee onSuccess={reload} />

      <EmployeeList refresh={refresh} />
    </div>
  );
}

export default EmployeesPage;