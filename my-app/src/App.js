import { useState } from "react";
import "./App.css";

function App() {
  const [secret, setSecret] = useState("");

  return (
    <div>
      <input
        //type='password'
        value={secret}
        onChange={(e) => setSecret(e.target.value)}
        placeholder="Enter Secret"
      />
    </div>
  );
}

export default App;
