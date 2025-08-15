import React, { useState, useEffect } from "react";

export default function App() {
  const [name, setName] = useState("");
  const [randomNum, setRandomNum] = useState(0);
  const [theme, setTheme] = useState("light");
  const [today, setToday] = useState("");

  useEffect(() => {
    const userName = prompt("Введите ваше имя:");
    setName(userName || "name");
    setRandomNum(Math.floor(Math.random() * 101));

    const date = new Date();
    setToday(date.toLocaleDateString("ru-RU"));
    const hour = date.getHours();
    if (hour >= 6 && hour < 18) {
      setTheme("light");
    } else {
      setTheme("dark");
    }
  }, []);

  const cardStyle = {
    backgroundColor: theme === "light" ? "#fff" : "#555",
    padding: "20px 40px",
    borderRadius: "10px",
    textAlign: "left",
    boxShadow:
      theme === "light"
        ? "0 2px 5px rgba(0,0,0,0.2)"
        : "0 2px 5px rgba(255,255,255,0.2)",
    maxWidth: "300px",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: theme === "light" ? "#fff" : "#000",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: theme === "light" ? "#000" : "#fff",
      }}
    >
      <div style={cardStyle}>
        <p>
          Hello my name is:{" "}
          <span style={{ color: "gold" }}>{name}</span>
        </p>
        <p>
          This is the day:{" "}
          <span style={{ color: "gold" }}>{today}</span>
        </p>
        <p>A random number from 0 to 100:</p>
        <h1 style={{ textAlign: "center" }}>{randomNum}</h1>
      </div>
    </div>
  );
}
