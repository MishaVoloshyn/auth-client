import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [msg, setMsg] = useState("");

  const navigate = useNavigate();

  const handleRegister = async () => {
    // Проверка на клиенте
    if (password !== confirm) {
      setMsg("HI: паролі не співпадають");
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          login: login,
          password: password,
          confirmPassword: confirm
        })
      });

      const data = await response.json();
      setMsg(data.message);

      // Если успех — переход на логин
      if (data.success) {
        setTimeout(() => navigate("/login"), 1500);
      }

    } catch (error) {
      setMsg("HI: сервер недоступний");
      console.error(error);
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Реєстрація</h2>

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

      <input
        placeholder="Підтвердити пароль"
        type="password"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
      /><br /><br />

      <button onClick={handleRegister}>Зареєструватись</button>

      <p>{msg}</p>
    </div>
  );
}

export default Register;
