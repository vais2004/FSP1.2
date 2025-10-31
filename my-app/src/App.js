import { useState } from "react";
import "./App.css";

function App() {
  const [secret, setSecret] = useState("");
  const handleLogic = async () => {
    const response = await fetch("http://localhost:3000/admin/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ secret }),
    });
    const data = await response.json();
    console.log(data);
    localStorage.setItem("adminToken", data.token);
  };

  return (
    <div>
      <input
        //type='password'
        value={secret}
        onChange={(e) => setSecret(e.target.value)}
        placeholder="Enter Secret"
      />
      <button onClick={handleLogic}>Login</button>
    </div>
  );
}

export default App;
