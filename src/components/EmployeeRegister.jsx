import React, { useState } from "react";

const EmployeeRegister = () => {
  const [emp, setEmp] = useState({
    eid: "",
    ename: "",
    edept: "",
    email: "",
     esal: ""
  });

  const handleChange = (e) => {
    setEmp({
      ...emp,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Employee Data:", emp);
    alert("Employee Registered Successfully!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-yellow-100">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">
          Employee Registration
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="number"
            name="eid"
            placeholder="Enter Employee id"
            value={emp.eid}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />

          <input
            type="text"
            name="ename"
            placeholder="Enter Employee Name"
            value={emp.ename}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />

          <input
            type="text"
            name="edept"
            placeholder="Enter Department Name"
            value={emp.edpet}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />

         
          <input
            type="email"
            name="email"
            placeholder="Enter Email ID"
            value={emp.email}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
  	<input
            type="number"
            name="esal"
            placeholder="Enter Salary"
            value={emp.esal}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />


          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-300"
          >
            Register Employee
          </button>
        </form>
      </div>
    </div>
  );
};

export default EmployeeRegister;
