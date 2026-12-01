function StudentCard({ student, onDelete }) {
  const initials = student.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className="student-card">
      <div className="avatar">{initials}</div>
      <div className="student-info">
        <h3>{student.name}</h3>
        <p>Roll No: {student.rollNo}</p>
        <span className="branch-tag">{student.branch}</span>
      </div>
      <button
        className="delete-btn"
        type="button"
        onClick={() => onDelete(student.id)}
        aria-label={`Delete ${student.name}`}
      >
        Delete
      </button>
    </article>
  );
}

export default StudentCard;
