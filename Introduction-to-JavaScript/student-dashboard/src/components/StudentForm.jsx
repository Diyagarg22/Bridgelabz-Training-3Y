import { useState } from "react";

function StudentForm({ onAddStudent }) {
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [branch, setBranch] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const newStudent = {
      id: Date.now(),
      name: name.trim(),
      rollNo: rollNo.trim(),
      branch
    };

    onAddStudent(newStudent);
    setName("");
    setRollNo("");
    setBranch("");
  }

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">REGISTRATION</p>
          <h2>Add New Student</h2>
        </div>
      </div>

      <form className="student-form" onSubmit={handleSubmit}>
        <label>
          Student name
          <input
            type="text"
            placeholder="e.g. Rahul Sharma"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </label>

        <label>
          Roll number
          <input
            type="text"
            placeholder="e.g. 104"
            value={rollNo}
            onChange={(event) => setRollNo(event.target.value)}
            required
          />
        </label>

        <label>
          Branch
          <select
            value={branch}
            onChange={(event) => setBranch(event.target.value)}
            required
          >
            <option value="">Select branch</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Information Technology">Information Technology</option>
            <option value="Mechanical">Mechanical</option>
            <option value="Electronics">Electronics</option>
          </select>
        </label>

        <button className="primary-btn" type="submit">+ Add Student</button>
      </form>
    </section>
  );
}

export default StudentForm;
