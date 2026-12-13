
import { useState } from "react";
import { checkBackend, predictTraffic } from "./services/api";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    vehicle_count: 120,
    average_speed: 25,
    hour: 18,
    road_occupancy: 75,
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [connection, setConnection] = useState("Not checked");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: Number(e.target.value),
    });
  };

  const testConnection = async () => {
    try {
      const response = await checkBackend();
      setConnection(response.data.message);
      setError("");
    } catch {
      setConnection("Backend connection failed");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await predictTraffic(form);
      setResult(response.data);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        "Could not connect to the backend. Check whether FastAPI is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container">
      <header>
        <h1>TrafficVision</h1>
        <p>Intelligent Urban Traffic Analytics and Prediction System</p>
      </header>

      <section className="panel">
        <h2>Backend Connection</h2>
        <p>{connection}</p>
        <button type="button" onClick={testConnection}>
          Test API Connection
        </button>
      </section>

      <section className="panel">
        <h2>Traffic Analysis</h2>

        <form onSubmit={handleSubmit}>
          <label>
            Vehicle Count
            <input
              type="number"
              name="vehicle_count"
              min="0"
              value={form.vehicle_count}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Average Speed (km/h)
            <input
              type="number"
              name="average_speed"
              min="0"
              step="0.1"
              value={form.average_speed}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Hour (0–23)
            <input
              type="number"
              name="hour"
              min="0"
              max="23"
              value={form.hour}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Road Occupancy (%)
            <input
              type="number"
              name="road_occupancy"
              min="0"
              max="100"
              step="0.1"
              value={form.road_occupancy}
              onChange={handleChange}
              required
            />
          </label>

          <button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Analyze Traffic"}
          </button>
        </form>
      </section>

      {error && <p className="error">{error}</p>}

      {result && (
        <section className="panel">
          <h2>API Response</h2>
          <p><strong>Status:</strong> {result.status}</p>
          <p>{result.message}</p>
          <p>
            <strong>Prediction:</strong>{" "}
            {result.prediction ?? "Not available yet"}
          </p>
          <pre>{JSON.stringify(result.input_data, null, 2)}</pre>
        </section>
      )}
    </main>
  );
}

export default App;