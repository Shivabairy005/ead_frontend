import React, { useState } from "react";

function App() {
  const [form, setForm] = useState({
    name: "",
    rollno: "",
    gender: "",
    skills: [],
  });
  const [message, setMessage] = useState("");

  // List of available skills
  const availableSkills = ["C", "Python", "React", "JavaScript", "Node.js"];

  // Handle text input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle skill checkbox change
  const handleSkillChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      // Add skill
      setForm({ ...form, skills: [...form.skills, value] });
    } else {
      // Remove skill
      setForm({
        ...form,
        skills: form.skills.filter((skill) => skill !== value),
      });
    }
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const BASE_URL = "https://ead-lab-g2uz.onrender.com/";

    try {
      const res = await fetch(`${BASE_URL}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setMessage(data.message || "Form submitted!");
      setForm({ name: "", rollno: "", gender: "", skills: [] });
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

        <label>Skills:</label>
        <div style={{ marginBottom: "10px" }}>
          {availableSkills.map((skill) => (
            <label key={skill} style={{ display: "block" }}>
              <input
                type="checkbox"
                value={skill}
                checked={form.skills.includes(skill)}
                onChange={handleSkillChange}
              />
              {skill}
            </label>
          ))}
        </div>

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
