
function StudentCard({ student, onView }) {
  return (
    <div className="student-card">
      <h2>{student.name}</h2>
      <p>Register Number: {student.roll}</p>
      <p>Department: {student.department}</p>
      <p>CGPA: {student.cgpa}</p>
      <p>Status: {student.status}</p>

      <button onClick={() => onView(student)}>
        View Details
      </button>
    </div>
  );
}

export default StudentCard;
