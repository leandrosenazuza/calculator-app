import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import loginHeader from "../assets/login-header.png";

export default function Login({ setUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    localStorage.removeItem("user");

    if (!username || !password) {
      setError("Preencha todos os campos.");
      return;
    }

    console.log("Tentando logar:", username);

    try {
      const res = await axios.post("/api/login", { username, password });
      console.log("Login bem-sucedido:", res.data);
      localStorage.setItem("user", JSON.stringify(res.data));
      setUser(res.data); // ✅ atualiza App.jsx

      if (res.data.type === "admin") {
        navigate("/admin");
      } else {
        navigate("/calculadora");
      }
    } catch (err) {
      console.log("Erro no login:", err);
      setError("Login inválido.");
    }
  };

  return (
    <div className="login-page app-background">
      <div className="login-shell">
        <img src={loginHeader} alt="Real na Mão" className="login-logo" />
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleLogin();
          }}
          className="login-card"
        >
          <h1 className="login-title">Login</h1>
          <input
            type="text"
            placeholder="Usuário"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="login-field"
          />
          <input
            type="password"
            placeholder="Senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="login-field"
          />
          <button type="submit" className="login-submit">
            Entrar
          </button>
          {error && <p className="login-error">{error}</p>}
        </form>
      </div>
    </div>
  );
}
