import { useEffect, useState } from "react";
import "./App.css";

const API = "http://https://fsd3-mt2-k7fh.onrender.com/api";

function App() {
  const [complaints, setComplaints] = useState([]);
  const [dashboard, setDashboard] = useState({});
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");

  const [form, setForm] = useState({
    studentName: "",
    rollNumber: "",
    email: "",
    category: "",
    location: "",
    description: "",
  });

  const loadData = async () => {
    const c = await fetch(`${API}/complaints`);
    const d = await fetch(`${API}/dashboard`);
    setComplaints(await c.json());
    setDashboard(await d.json());
  };

  useEffect(() => {
    loadData();
  }, []);

  const submitComplaint = async (e) => {
    e.preventDefault();

    const response = await fetch(`${API}/complaints`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (response.ok) {
      alert("Complaint submitted successfully!");
      setForm({
        studentName: "",
        rollNumber: "",
        email: "",
        category: "",
        location: "",
        description: "",
      });
      loadData();
    } else {
      alert("Could not submit complaint.");
    }
  };

  const updateStatus = async (id, newStatus) => {
    await fetch(`${API}/complaints/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    loadData();
  };

  const deleteComplaint = async (id) => {
    if (!window.confirm("Delete this complaint?")) return;
    await fetch(`${API}/complaints/${id}`, { method: "DELETE" });
    loadData();
  };

  const filtered = complaints.filter(
    (c) =>
      c.rollNumber.toLowerCase().includes(search.toLowerCase()) &&
      (!category || c.category === category) &&
      (!status || c.status === status),
  );

  return (
    <div className="container">
      <h1>Campus Facility Complaint Management</h1>

      <h2>Dashboard</h2>
      <div className="dashboard">
        <div>Total: {dashboard.total ?? 0}</div>
        <div>Pending: {dashboard.pending ?? 0}</div>
        <div>In Progress: {dashboard.inProgress ?? 0}</div>
        <div>Resolved: {dashboard.resolved ?? 0}</div>
      </div>

      <h2>Submit Complaint</h2>
      <form onSubmit={submitComplaint}>
        {["studentName", "rollNumber", "email", "location"].map((field) => (
          <input
            key={field}
            placeholder={field}
            type={field === "email" ? "email" : "text"}
            required
            value={form[field]}
            onChange={(e) => setForm({ ...form, [field]: e.target.value })}
          />
        ))}

        <select
          required
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          <option value="">Select Category</option>
          {[
            "Classroom",
            "Laboratory",
            "Library",
            "Washroom",
            "Electricity",
            "Internet",
            "Other",
          ].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>

        <textarea
          placeholder="Description"
          required
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <button type="submit">Submit Complaint</button>
      </form>

      <h2>All Complaints</h2>

      <input
        placeholder="Search by Roll Number"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">All Categories</option>
        {[
          "Classroom",
          "Laboratory",
          "Library",
          "Washroom",
          "Electricity",
          "Internet",
          "Other",
        ].map((x) => (
          <option key={x}>{x}</option>
        ))}
      </select>

      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="">All Statuses</option>
        {["Pending", "In Progress", "Resolved"].map((x) => (
          <option key={x}>{x}</option>
        ))}
      </select>

      {filtered.map((c) => (
        <div className="complaint" key={c._id}>
          <h3>
            {c.studentName} - {c.rollNumber}
          </h3>
          <p>
            {c.category} | {c.location}
          </p>
          <p>{c.description}</p>
          <p>Status: {c.status}</p>

          <select
            value={c.status}
            onChange={(e) => updateStatus(c._id, e.target.value)}
          >
            {["Pending", "In Progress", "Resolved"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>

          <button onClick={() => deleteComplaint(c._id)}>Delete</button>
        </div>
      ))}

      <footer>Name: Aaradhya Singh | Roll Number: 2500320100006 </footer>
    </div>
  );
}

export default App;
