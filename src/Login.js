import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    const response = await fetch("http://localhost:8080/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ login, password })
    });

    const text = await response.text();
    setMsg(text);

    if (text.startsWith("TAK")) {
      setTimeout(() => navigate("/main"), 1500);
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Вхід</h2>

      <input
        placeholder="Логін"
        value={login}
        onChange={(e) => setLogin(e.target.value)}
      /><br /><br />

      <input
        placeholder="Пароль"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      /><br /><br />

      <button onClick={handleLogin}>Увійти</button>

      <p>{msg}</p>
    </div>
  );
}

export default Login;
