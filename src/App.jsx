import { useState } from "react";
import "./App.css";

function App() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [message, setMessage] = useState("");

  const calculateBMI = () => {
    if (!weight || !height || weight <= 0 || height <= 0) {
      setMessage("Please enter valid weight and height.");
      setBmi(null);
      return;
    }

    const heightInMeters = height / 100;
    const result = weight / (heightInMeters * heightInMeters);

    setBmi(result.toFixed(2));

    if (result < 18.5) {
      setMessage("Underweight");
    } else if (result < 25) {
      setMessage("Normal weight");
    } else if (result < 30) {
      setMessage("Overweight");
    } else {
      setMessage("Obese");
    }
  };

  const reset = () => {
    setWeight("");
    setHeight("");
    setBmi(null);
    setMessage("");
  };

  return (
    <div className="container">
      <div className="bmi-card">
        <h1>BMI Calculator</h1>

        <div className="input-group">
          <label>Weight (kg)</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="Enter weight"
          />
        </div>

        <div className="input-group">
          <label>Height (cm)</label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="Enter height"
          />
        </div>

        <div className="buttons">
          <button onClick={calculateBMI}>Calculate BMI</button>
          <button className="reset" onClick={reset}>
            Reset
          </button>
        </div>

        {bmi && (
          <div className="result">
            <h2>Your BMI</h2>
            <p className="bmi-value">{bmi}</p>
            <p>{message}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;