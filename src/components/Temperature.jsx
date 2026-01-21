import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../components/styles.css";

const Temperature = () => {
  const [temp, setTemp] = useState(null);
  const [city, setCity] = useState("");
  const [tempBg, setTempBg] = useState("#ffffff");

  useEffect(() => {
    const storedCity = localStorage.getItem("city") || "guntur";
    setCity(storedCity);

    axios
      .get("https://geocoding-api.open-meteo.com/v1/search", {
        params: { name: storedCity, count: 1 }
      })
      .then((res) => {
        if (!res.data.results) {
          throw new Error("City not found");
        }

        const { latitude, longitude } = res.data.results[0];

        return axios.get("https://api.open-meteo.com/v1/forecast", {
          params: {
            latitude,
            longitude,
            current_weather: true
          }
        });
      })
      .then((res) => {
        const temperature = res.data.current_weather.temperature;
        setTemp(temperature);

        // 🎨 Temperature-based background (NO lavender)
        if (temperature < 10) {
          setTempBg("#87ceeb"); // sky blue
        } else if (temperature < 20) {
          setTempBg("#add8e6"); // light blue
        } else if (temperature < 30) {
          setTempBg("#ffcc99"); // light orange
        } else {
          setTempBg("#ff4c4c"); // red
        }
      })
      .catch((err) => {
        console.error(err);
        setTemp(null);
      });
  }, []);

  return (
    <>
      {/* Lavender header */}
      <div className="head">
        <Link to="/">Main Page</Link>
        <Link to="/temperature">Weather Page</Link>
      </div>

      {/* Temperature area ONLY */}
      <div
        style={{
          minHeight: "calc(100vh - 70px)",
          backgroundColor: tempBg,
          padding: "40px"
        }}
      >
        <h3>Weather Information</h3>
        <h2>City: {city}</h2>

        {temp !== null ? (
          <h1>Temperature is {temp} °C</h1>
        ) : (
          <h1>Temperature not available</h1>
        )}
      </div>
    </>
  );
};

export default Temperature;
