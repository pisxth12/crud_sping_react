import React, { useEffect, useState } from "react";
import {
  getAllStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from "./services/StudentService";

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ firstName: "", lastName: "", gender: "" });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const result = await getAllStudents();
      if (result.success) setStudents(result.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch students");
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await updateStudent(editId, form);
        setEditId(null);
      } else {
        await createStudent(form);
      }
      setForm({ firstName: "", lastName: "", gender: "" });
      fetchStudents();
    } catch (err) {
      console.error(err);
      alert("Operation failed");
    }
  };

  const handleEdit = (student) => {
    setForm({
      firstName: student.firstName,
      lastName: student.lastName,
      gender: student.gender,
    });
    setEditId(student.id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;
    try {
      await deleteStudent(id);
      fetchStudents();
    } catch (err) {
      console.error(err);
      alert("Failed to delete student");
    }
  };

  return (
    <div style={{ maxWidth: 800, margin: "40px auto", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center", color: "#2c3e50" }}>Student Management</h1>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <input
          name="firstName"
          placeholder="First Name"
          value={form.firstName}
          onChange={handleChange}
          required
          style={{ padding: "8px", flex: "1 1 150px" }}
        />
        <input
          name="lastName"
          placeholder="Last Name"
          value={form.lastName}
          onChange={handleChange}
          required
          style={{ padding: "8px", flex: "1 1 150px" }}
        />
        <select
          name="gender"
          value={form.gender}
          onChange={handleChange}
          required
          style={{ padding: "8px", flex: "1 1 100px" }}
        >
          <option value="">Select Gender</option>
          <option value="M">Male</option>
          <option value="F">Female</option>
        </select>
        <button
          type="submit"
          style={{
            padding: "8px 16px",
            backgroundColor: "#3498db",
            color: "#fff",
            border: "none",
            cursor: "pointer",
            flex: "1 1 100px",
          }}
        >
          {editId ? "Update" : "Add"}
        </button>
      </form>

      {/* Table */}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          textAlign: "left",
          backgroundColor: "#ecf0f1",
        }}
      >
        <thead style={{ backgroundColor: "#34495e", color: "#fff" }}>
          <tr>
            <th style={{ padding: "10px" }}>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Gender</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center", padding: "10px" }}>
                No students found
              </td>
            </tr>
          ) : (
            students.map((student) => (
              <tr key={student.id}>
                <td style={{ padding: "8px", borderBottom: "1px solid #bdc3c7" }}>
                  {student.id}
                </td>
                <td style={{ padding: "8px", borderBottom: "1px solid #bdc3c7" }}>
                  {student.firstName}
                </td>
                <td style={{ padding: "8px", borderBottom: "1px solid #bdc3c7" }}>
                  {student.lastName}
                </td>
                <td style={{ padding: "8px", borderBottom: "1px solid #bdc3c7" }}>
                  {student.gender}
                </td>
                <td style={{ padding: "8px", borderBottom: "1px solid #bdc3c7" }}>
                  <button
                    onClick={() => handleEdit(student)}
                    style={{
                      marginRight: "5px",
                      padding: "4px 8px",
                      backgroundColor: "#f1c40f",
                      border: "none",
                      cursor: "pointer",
                      color: "#fff",
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(student.id)}
                    style={{
                      padding: "4px 8px",
                      backgroundColor: "#e74c3c",
                      border: "none",
                      cursor: "pointer",
                      color: "#fff",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
