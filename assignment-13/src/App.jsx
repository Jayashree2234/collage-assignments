import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  addStudent,
  deleteStudent,
  updateStudent,
  markAttendance,
  deleteAttendance,
} from "./redux/studentSlice";

import "./App.css";

function App() {
  const dispatch = useDispatch();

  const students = useSelector(
    (state) => state.students.students
  );

  const attendance = useSelector(
    (state) => state.students.attendance
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("BCA");
  const [semester, setSemester] = useState("4th");
  const [section, setSection] = useState("A");

  const [editId, setEditId] = useState(null);

  const [search, setSearch] = useState("");
  const [filterDept, setFilterDept] = useState("All");
  const [filterSemester, setFilterSemester] = useState("All");
  const [filterSection, setFilterSection] = useState("All");

  const [selectedStudent, setSelectedStudent] = useState("");
  const [subject, setSubject] = useState("");
  const [status, setStatus] = useState("P");

  const [reportMonth, setReportMonth] = useState(
    new Date().toISOString().slice(0, 7)
  );

  const today = new Date().toISOString().slice(0, 10);

  // Add and Update Student
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim()) {
      alert("Please enter Student Name and Email");
      return;
    }

    const studentData = {
      id: editId !== null ? editId : Date.now(),
      name: name.trim(),
      email: email.trim(),
      department,
      semester,
      section,
    };

    if (editId !== null) {
      dispatch(updateStudent(studentData));
      alert("Student Updated Successfully!");
    } else {
      dispatch(addStudent(studentData));
      alert("Student Added Successfully!");
    }

    resetForm();
  };

  // Reset Form
  const resetForm = () => {
    setName("");
    setEmail("");
    setDepartment("BCA");
    setSemester("4th");
    setSection("A");
    setEditId(null);
  };

  // Edit Student
  const handleEdit = (student) => {
    setEditId(student.id);
    setName(student.name);
    setEmail(student.email);
    setDepartment(student.department);
    setSemester(student.semester);
    setSection(student.section);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Delete Student
  const handleDelete = (id) => {
    if (window.confirm("Delete this student?")) {
      dispatch(deleteStudent(id));
    }
  };

  // Mark Attendance
  const handleAttendance = (e) => {
    e.preventDefault();

    if (!selectedStudent || !subject.trim()) {
      alert("Please select Student and Subject");
      return;
    }

    dispatch(
      markAttendance({
        id: Date.now(),
        studentId: Number(selectedStudent),
        subject: subject.trim(),
        date: today,
        status,
      })
    );

    setSelectedStudent("");
    setSubject("");
    setStatus("P");

    alert("Attendance Saved Successfully!");
  };

  // Search and Filter
  const filteredStudents = students.filter((student) => {
    const matchSearch =
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      String(student.id).includes(search);

    const matchDept =
      filterDept === "All" ||
      student.department === filterDept;

    const matchSemester =
      filterSemester === "All" ||
      student.semester === filterSemester;

    const matchSection =
      filterSection === "All" ||
      student.section === filterSection;

    return (
      matchSearch &&
      matchDept &&
      matchSemester &&
      matchSection
    );
  });

  // Attendance Summary
  const present = attendance.filter(a => a.status === "P").length;
  const absent = attendance.filter(a => a.status === "A").length;
  const late = attendance.filter(a => a.status === "PL").length;
  const official = attendance.filter(a => a.status === "E").length;

  const percentage =
    attendance.length > 0
      ? (
          ((present + late + official) / attendance.length) *
          100
        ).toFixed(1)
      : 0;

  // Daily and Monthly Report
  const dailyRecords = attendance.filter(
    a => a.date === today
  );

  const monthlyRecords = attendance.filter(
    a => a.date.startsWith(reportMonth)
  );

  // CSV Export
  const exportCSV = () => {
    const rows = [
      ["Student ID", "Student Name", "Subject", "Date", "Status"],
      ...attendance.map(a => {
        const student = students.find(
          s => s.id === a.studentId
        );

        return [
          a.studentId,
          student?.name || "Deleted Student",
          a.subject,
          a.date,
          a.status,
        ];
      }),
    ];

    const csv = rows.map(row =>
      row.map(value =>
        `"${String(value).replace(/"/g, '""')}"`
      ).join(",")
    ).join("\n");

    const blob = new Blob(
      ["\uFEFF" + csv],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "attendance-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2>🎓 Student MS</h2>

        <div className="menu">
          <p>📊 Dashboard</p>
          <p>👨‍🎓 Students</p>
          <p>📅 Attendance</p>
          <p>📈 Reports</p>
        </div>
      </aside>

      <main className="main-content">

        {/* Header */}
        <header className="header">
          <div>
            <h1>Student Attendance</h1>
            <p>Manage Students and Attendance Records</p>
          </div>
          <div className="profile">Admin</div>
        </header>

        {/* Dashboard Cards */}
        <section className="stats">
          <div className="stat-card blue">
            <h3>Total Students</h3>
            <h1>{students.length}</h1>
          </div>

          <div className="stat-card green">
            <h3>Present</h3>
            <h1>{present}</h1>
          </div>

          <div className="stat-card red">
            <h3>Absent</h3>
            <h1>{absent}</h1>
          </div>

          <div className="stat-card orange">
            <h3>Late</h3>
            <h1>{late}</h1>
          </div>
        </section>

        {/* Attendance Percentage */}
        <section className="panel">
          <h2>Attendance Percentage</h2>
          <h1>{percentage}%</h1>

          <div className="progress">
            <div
              className="progress-bar"
              style={{ width: `${percentage}%` }}
            />
          </div>

          <p>Official Engagement: {official}</p>
        </section>

        {/* Add Student Form */}
        <section className="panel">
          <h2>
            {editId !== null ? "✏️ Edit Student" : "➕ Add New Student"}
          </h2>

          <form
            onSubmit={handleSubmit}
            className="student-form"
          >
            <input
              type="text"
              placeholder="Student Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            >
              <option value="BCA">BCA</option>
              <option value="BBA">BBA</option>
              <option value="MCA">MCA</option>
            </select>

            <select
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
            >
              {["1st", "2nd", "3rd", "4th", "5th", "6th"].map(s => (
                <option key={s} value={s}>{s} Semester</option>
              ))}
            </select>

            <select
              value={section}
              onChange={(e) => setSection(e.target.value)}
            >
              <option value="A">Section A</option>
              <option value="B">Section B</option>
              <option value="C">Section C</option>
            </select>

            <button type="submit" className="add-btn">
              {editId !== null ? "Update Student" : "Add Student"}
            </button>

            {editId !== null && (
              <button
                type="button"
                className="delete-btn"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
          </form>
        </section>

        {/* Mark Attendance */}
        <section className="panel">
          <h2>📅 Mark Attendance</h2>

          <form
            onSubmit={handleAttendance}
            className="student-form"
          >
            <select
              value={selectedStudent}
              onChange={(e) => setSelectedStudent(e.target.value)}
              required
            >
              <option value="">Select Student</option>

              {students.map(student => (
                <option key={student.id} value={student.id}>
                  {student.name}
                </option>
              ))}
            </select>

            <input
              placeholder="Subject Name"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            />

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="P">Present (P)</option>
              <option value="A">Absent (A)</option>
              <option value="PL">Late (PL)</option>
              <option value="E">Official Engagement (E)</option>
            </select>

            <button type="submit">Save Attendance</button>
          </form>
        </section>

        {/* Student Records */}
        <section className="panel">
          <h2>👨‍🎓 Student Records</h2>

          <input
            className="search"
            placeholder="Search by Name or ID"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="filters">
            <select
              value={filterDept}
              onChange={(e) => setFilterDept(e.target.value)}
            >
              <option value="All">All Departments</option>
              <option value="BCA">BCA</option>
              <option value="BBA">BBA</option>
              <option value="MCA">MCA</option>
            </select>

            <select
              value={filterSemester}
              onChange={(e) => setFilterSemester(e.target.value)}
            >
              <option value="All">All Semesters</option>
              {["1st", "2nd", "3rd", "4th", "5th", "6th"].map(s => (
                <option key={s} value={s}>{s} Semester</option>
              ))}
            </select>

            <select
              value={filterSection}
              onChange={(e) => setFilterSection(e.target.value)}
            >
              <option value="All">All Sections</option>
              <option value="A">Section A</option>
              <option value="B">Section B</option>
              <option value="C">Section C</option>
            </select>
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Semester</th>
                  <th>Section</th>
                  <th>Email</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.map(student => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>{student.name}</td>
                    <td>{student.department}</td>
                    <td>{student.semester}</td>
                    <td>{student.section}</td>
                    <td>{student.email}</td>
                    <td>
                      <button
                        type="button"
                        onClick={() => handleEdit(student)}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        className="delete-btn"
                        onClick={() => handleDelete(student.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredStudents.length === 0 && (
                  <tr>
                    <td colSpan="7">No Students Found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Daily Report */}
        <section className="panel">
          <h2>Daily Attendance Report</h2>
          <p>Date: {today}</p>
          <p>Total Records: {dailyRecords.length}</p>
        </section>

        {/* Monthly Report */}
        <section className="panel">
          <h2>Monthly Attendance Report</h2>

          <input
            type="month"
            value={reportMonth}
            onChange={(e) => setReportMonth(e.target.value)}
          />

          <p>Total Records: {monthlyRecords.length}</p>
          <p>Present: {monthlyRecords.filter(a => a.status === "P").length}</p>
          <p>Absent: {monthlyRecords.filter(a => a.status === "A").length}</p>
          <p>Late: {monthlyRecords.filter(a => a.status === "PL").length}</p>
          <p>Official: {monthlyRecords.filter(a => a.status === "E").length}</p>
        </section>

        {/* Attendance Chart */}
        <section className="panel">
          <h2>📈 Attendance Chart</h2>

          <div className="chart">
            {[
              { label: "Present", value: present, color: "#16a34a" },
              { label: "Absent", value: absent, color: "#dc2626" },
              { label: "Late", value: late, color: "#ea580c" },
              { label: "Official", value: official, color: "#2563eb" },
            ].map(item => (
              <div className="chart-item" key={item.label}>
                <div
                  className="chart-bar"
                  style={{
                    height: `${Math.max(
                      8,
                      (item.value / Math.max(1, attendance.length)) * 180
                    )}px`,
                    background: item.color,
                  }}
                />
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Attendance Records */}
        <section className="panel">
          <h2>📋 Attendance Records</h2>

          <button type="button" onClick={exportCSV}>
            Export CSV
          </button>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Name</th>
                  <th>Subject</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {attendance.map(record => {
                  const student = students.find(
                    s => s.id === record.studentId
                  );

                  return (
                    <tr key={record.id}>
                      <td>{record.studentId}</td>
                      <td>{student?.name || "Deleted Student"}</td>
                      <td>{record.subject}</td>
                      <td>{record.date}</td>
                      <td>{record.status}</td>
                      <td>
                        <button
                          type="button"
                          className="delete-btn"
                          onClick={() => {
                            if (window.confirm("Delete attendance?")) {
                              dispatch(deleteAttendance(record.id));
                            }
                          }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })}

                {attendance.length === 0 && (
                  <tr>
                    <td colSpan="6">No Attendance Records Yet</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

      </main>
    </div>
  );
}

export default App;