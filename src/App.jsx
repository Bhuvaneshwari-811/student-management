
import { useState } from "react";
import "./App.css";

import Header from "./components/Header.jsx";
import StudentList from "./components/StudentList.jsx";
import StudentDetails from "./components/StudentDetails.jsx";

function App() {
  const [selectedStudent, setSelectedStudent] = useState(null);

  const students = [
    {
      name: "Bhuvana",
      roll: "101",
      department: "CSE",
      cgpa: "8.5",
      status: "Active"
    },
    {
      name: "Anjali",
      roll: "102",
      department: "ECE",
      cgpa: "9.0",
      status: "Active"
    },
    {
      name: "Rahul",
      roll: "103",
      department: "IT",
      cgpa: "8.7",
      status: "Active"
    }
  ];

  return (
    <div className="app">
      <Header />

      <StudentList
        students={students}
        onView={setSelectedStudent}
      />

      <StudentDetails
        student={selectedStudent}
        onClose={() => setSelectedStudent(null)}
      />
    </div>
  );
}

export default App;
