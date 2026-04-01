import React, { useState } from "react";
import "./form.css";

const Form = () => {
  const initialState = {
    name: "",
    email: "",
    phone: "",
    gender: "",
    course: "",
    skills: [],
    address: "",
  };

  const [form, setForm] = useState(initialState);
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      let updatedSkills = [...form.skills];
      if (checked) updatedSkills.push(value);
      else updatedSkills = updatedSkills.filter((s) => s !== value);

      setForm({ ...form, skills: updatedSkills });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmittedData(form);


    setForm(initialState);
  };

  const handleReset = () => {
    setForm(initialState);
    setSubmittedData(null);
  };

  return (
    <>
    <div className="main-container">
      
      <div className="form-wrapper">

        <div className="left-panel">
          <h2>Let’s discuss on something <span>cool</span> together</h2>

          <div className="info">
            <p>📧 student@gmail.com</p>
            <p>📞 +92 300 1234567</p>
            <p>📍 Your Address Here</p>
          </div>

          {submittedData && (
            <div className="submitted-box">
              <h4>Submitted Data</h4>
              <p><b>Name:</b> {submittedData.name}</p>
              <p><b>Email:</b> {submittedData.email}</p>
              <p><b>Course:</b> {submittedData.course}</p>
              <p><b>Skills:</b> {submittedData.skills.join(", ")}</p>
            </div>
          )}
        </div>

        <div className="right-panel">
          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone"
              value={form.phone}
              onChange={handleChange}
            />

            <select
              name="course"
              value={form.course}
              onChange={handleChange}
            >
              <option value="">Select Course</option>
              <option>Web Development</option>
              <option>Graphic Design</option>
              <option>AI & Data Science</option>
              <option>Digital Marketing</option>
              <option>Cyber Security</option>
            </select>

            <div className="skills">
              {["HTML", "CSS", "JavaScript", "Bootstrap","Tailwind.Css", "React","Git/Github"].map((skill) => (
                <label key={skill}>
                  <input
                    type="checkbox"
                    value={skill}
                    checked={form.skills.includes(skill)}  // ✅ FIX
                    onChange={handleChange}
                  />
                  {skill}
                </label>
              ))}
            </div>

            <textarea
              name="address"
              placeholder="Your Address"
              value={form.address}
              onChange={handleChange}
            ></textarea>

            
            <div className="btn-group">
              <button type="submit">Submit Message</button>

              <button
                type="button"
                className="reset-btn"
                onClick={handleReset}
              >
                Reset Data
              </button>
            </div>

          </form>
        </div>

      </div>
    </div>
    </>
  );
};

export default Form;