import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "../components/styles.css";

function Master() {
  const [city, setCity] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const savedCity = localStorage.getItem("city");
    if (savedCity) {
      setCity(savedCity);
    }
  }, []);

  const handleProceed = () => {
    if (city.trim() !== "") {
      localStorage.setItem("city", city);
      navigate("/temperature");
    } else {
      alert("Please enter a city name");
    }
  };

  return (
    <>
      <div className="head">
        <Link to="/">Main</Link>
        <Link to="/temperature">Weather Page</Link>
      </div>

      <div className="page">
        <h3>Welcome to API access via Axios</h3>

        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={{
            width: "300px",
            padding: "10px",
            fontSize: "18px",
            marginTop: "20px"
          }}
        />

        <br /><br />

        <button className="glass-btn" onClick={handleProceed}>
          Proceed
        </button>
      </div>
    </>
  );
}

export default Master;
