import { useState } from "react";
import axios from "axios";

function App() {

  const [result, setResult] = useState("");

  const sendLog = async () => {

    try {

      const response = await axios.post(
        "http://localhost:3000/logs",
        {
          stack: "frontend",
          level: "info",
          package: "ui",
          message: "Button Clicked"
        }
      );

      setResult(
        JSON.stringify(response.data, null, 2)
      );

    } catch (error) {

      setResult("Error");

    }
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Logging Middleware</h1>

      <button onClick={sendLog}>
        Send Log
      </button>

      <pre>{result}</pre>

    </div>
  );
}

export default App;