"use client";

import { setItem } from "../utils/store";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e: any) => {
    console.log(e.target.name, e.target.value);
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    console.log("Submitting login form:", form);
    const res = await fetch("http://localhost:8080/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    console.log("Login response:", res);
    if (res.ok) {
      const data = await res.json(); // { token: "JWT..." }

      // Save JWT in localStorage (or cookie)
      

      setItem("auth_token", data.token);
      localStorage.setItem("auth_token", data.token);
      console.log("Stored auth_token:", data);

      alert("Login Successful!");
      router.push("/users"); // redirect to users page
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "40px auto", padding: 20 }}>
      <h1 className="text-2xl font-bold mb-4">Login</h1>

      <form onSubmit={(e) => {
        handleSubmit(e);
      }} style={{ display: "flex", flexDirection: "column", gap: 12 }}>

        <input
          type="text"
          name="email"
          placeholder="Email or Phone"
          value={form.email}
          onChange={handleChange}
          style={{ padding: 10, border: "1px solid #ccc", borderRadius: 6 }}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          style={{ padding: 10, border: "1px solid #ccc", borderRadius: 6 }}
        />

        <button
          type="submit"
          style={{
            background: "blue",
            color: "white",
            padding: 10,
            borderRadius: 6,
          }}
        >
          Login
        </button>
      </form>
    </div>
  );
}
