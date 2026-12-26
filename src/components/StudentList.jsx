
import StudentCard from "./StudentCard";

function StudentList({ students, onView }) {
  return (
    <div className="student-list">
      <h2>Student List</h2>

      {students.map((student) => (
        <StudentCard
          key={student.roll}
          student={student}
          onView={onView}
        />
      ))}
    </div>
  );
}

export default StudentList;
