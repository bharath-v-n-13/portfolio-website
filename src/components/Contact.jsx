import { useState } from "react";

export function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    alert(data.message);

    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-20">
      <form
        onSubmit={handleSubmit}
        className="max-w-xl mx-auto grid gap-4 p-6 rounded"
      >
        <input
          type="text"
          placeholder="Your Name"
          className="p-3 rounded text-black"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="email"
          placeholder="Your Email"
          className="p-3 rounded text-black"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <textarea
          placeholder="Message"
          rows="5"
          className="p-3 rounded text-black"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        ></textarea>

        <button className="bg-pink-600 text-white p-3 rounded">
          Send Message
        </button>
      </form>
    </section>
  );
}
