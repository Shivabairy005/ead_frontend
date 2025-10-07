import React, { useState } from "react";

function App() {
  const [form, setForm] = useState({
    name: "",
    rollno: "",
    gender: "",
    skills: [],
  });
  const [skillsInput, setSkillsInput] = useState(""); // temporary input for skills
  const [message, setMessage] = useState("");

  // Handle text input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle skills input change
  const handleSkillsInput = (e) => {
    setSkillsInput(e.target.value);
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Convert comma-separated string into array and remove empty entries
    const skillsArray = skillsInput
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s);

    const BASE_URL = "https://ead-lab-g2uz.onrender.com/";

    try {
      const res = await fetch(`${BASE_URL}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, skills: skillsArray }),
      });
      const data = await res.json();
      setMessage(data.message || "Form submitted!");
      setForm({ name: "", rollno: "", gender: "", skills: [] });
      setSkillsInput("");
    } catch (err) {
      console.error(err);
      setMessage("Error submitting form.");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", fontFamily: "Arial" }}>
      <h2>Student Form</h2>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <label>Roll No:</label>
        <input
          type="text"
          name="rollno"
          value={form.rollno}
          onChange={handleChange}
          required
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <label>Gender:</label>
        <div style={{ marginBottom: "10px" }}>
          <label>
            <input
              type="radio"
              name="gender"
              value="Male"
              checked={form.gender === "Male"}
              onChange={handleChange}
            />
            Male
          </label>{" "}
          <label>
            <input
              type="radio"
              name="gender"
              value="Female"
              checked={form.gender === "Female"}
              onChange={handleChange}
            />
            Female
          </label>
        </div>

        <label>Skills (comma separated):</label>
        <input
          type="text"
          value={skillsInput}
          onChange={handleSkillsInput}
          placeholder="e.g., C, Python, React"
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <button type="submit">Submit</button>
      </form>

      {message && (
        <p style={{ marginTop: "15px", color: "green", fontWeight: "bold" }}>
          {message}
        </p>
      )}
    </div>
  );
}

export default App;
