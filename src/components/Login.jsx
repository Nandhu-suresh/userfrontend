import React, { useState } from "react";

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ email: "", password: "" ,Mobile:""});
  const [msg, setMsg] = useState("");

  const handleSubmit = async () => {
    const res = await fetch("https://userbackend-2id4.onrender.com/ann/user/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    setMsg(data.message);

    if (data.success) {
      onLogin(data.user);
      setMsg(data.message);
    }
  };

  return (
    <div>
      <h2>Login</h2>

      <input
        placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        placeholder="Password"
        type="password"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <input
        placeholder="Mobile"
        type="Mobile"
        onChange={(e) => setForm({ ...form, Mobile: e.target.value })}
      />

      <button onClick={handleSubmit}>Login</button>

      <p>{msg}</p>
    </div>
  );
}
