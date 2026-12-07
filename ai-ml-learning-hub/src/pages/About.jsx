import { useState } from "react";

const emptyForm = { name: "", email: "", topic: "", message: "" };

function About() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = "Name must be at least 2 characters.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email address.";
    if (!form.topic) e.topic = "Please choose a topic.";
    if (form.message.trim().length < 10) e.message = "Message must be at least 10 characters.";
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" });
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length === 0) {
      setSubmitted(true);
      setForm(emptyForm);
    }
  };

  return (
    <div className="about">
      <h1>About this project</h1>
      <p>
        AI / ML Learning Hub is a React app for exploring machine learning
        algorithms and datasets. Topics come from a local JSON file, and the
        Datasets page loads live data from the Hugging Face public API.
      </p>

      <h2>Suggest a topic</h2>
      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" value={form.name} onChange={handleChange} />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" value={form.email} onChange={handleChange} />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        <div className="field">
          <label htmlFor="topic">Topic type</label>
          <select id="topic" name="topic" value={form.topic} onChange={handleChange}>
            <option value="">Choose one</option>
            <option value="algorithm">Algorithm</option>
            <option value="dataset">Dataset</option>
          </select>
          {errors.topic && <span className="field-error">{errors.topic}</span>}
        </div>

        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="4"
            value={form.message}
            onChange={handleChange}
          />
          {errors.message && <span className="field-error">{errors.message}</span>}
        </div>

        <button className="btn" type="submit">Send suggestion</button>
        {submitted && <p className="success">Thanks! Your suggestion was received.</p>}
      </form>
    </div>
  );
}

export default About;