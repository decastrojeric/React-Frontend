import Header from "./components/Header";
import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <>
      <Header />
      <main style={{ maxWidth: 400, margin: "2rem auto", padding: "2rem", background: "#fff", borderRadius: 12, boxShadow: "0 2px 16px rgba(0,0,0,0.07)", textAlign: "center" }}>
        <h1 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", color: "#1976d2" }}>Login</h1>
        <form style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={e => setName(e.target.value)}
            style={{ padding: "0.75rem", borderRadius: 8, border: "1px solid #ccc", fontSize: "1rem" }}
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={{ padding: "0.75rem", borderRadius: 8, border: "1px solid #ccc", fontSize: "1rem" }}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={{ padding: "0.75rem", borderRadius: 8, border: "1px solid #ccc", fontSize: "1rem" }}
          />
          <button type="submit" style={{ padding: "0.75rem 2rem", background: "#1976d2", color: "#fff", border: "none", borderRadius: 8, fontWeight: 500, cursor: "pointer", fontSize: "1rem" }}>
            Login
          </button>
        </form>
        <div style={{ marginTop: "1.5rem", color: "#444", fontSize: "0.95rem" }}>
          <div>Name: <b>{name}</b></div>
          <div>Email: <b>{email}</b></div>
          <div>Password: <b>{password}</b></div>
        </div>
      </main>
    </>
  );
}

export default App;
