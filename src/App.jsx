import React from "react";
import "./App.css";
function App() {
  const student = {
    name: "G.Bhagya sai",
    regNo: "22CSE1234",
    department: "Computer Science and Engineering",
  };

  const subjects = [
    { name: "Data Structures Algorithms", attendance: 85 },
    { name: "FEDF", attendance: 80 },
    { name: "DDCA", attendance: 75 },
  ];

  const getBoxColor = (percentage) => {
    if (percentage > 75) return "bg-green-100 border-green-500";
    if (percentage >= 60) return "bg-yellow-100 border-yellow-500";
    return "bg-red-100 border-red-500";
  };

  const getTextColor = (percentage) => {
    if (percentage > 75) return "text-green-700";
    if (percentage >= 60) return "text-yellow-700";
    return "text-red-700";
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <nav className="bg-gray-800 text-white p-4">
        <h1 className="text-xl font-bold">Student Attendance Dashboard</h1>
        <div className="mt-2 text-sm">
          <p>Name: {student.name}</p>
          <p>Register No: {student.regNo}</p>
          <p>Department: {student.department}</p>
        </div>
      </nav>

      {/* Content Section */}
      <div className="p-6 max-w-3xl mx-auto">
        {subjects.map((subject, index) => (
          <div
            key={index}
            className={`rounded-lg p-4 mb-4 border-l-4 ${getBoxColor(subject.attendance)}`}
          >
            <div className="flex justify-between items-center">
              <h2 className="font-semibold">{subject.name}</h2>
              <span className={`font-bold ${getTextColor(subject.attendance)}`}>
                {subject.attendance}%
              </span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;