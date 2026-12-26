
import { useEffect } from "react";

function StudentDetails({ student, onClose }) {

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  if (!student) return null;

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="student-title"
        tabIndex="-1"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="student-title">Student Details</h2>

        <p>Name: {student.name}</p>
        <p>Register Number: {student.roll}</p>
        <p>Department: {student.department}</p>
        <p>CGPA: {student.cgpa}</p>
        <p>Academic Status: {student.status}</p>

        <button onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

export default StudentDetails;
