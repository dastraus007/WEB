import { useState } from "react";

function App() {
  const [message, setMessage] = useState("");

  return (
    <div style={{ padding: 20 }}>
      <button onClick={() => setMessage("I love React homework")}>
        Click me
      </button>

      <h1>{message}</h1>
    </div>
  );
}

export default App;
