import React, { useState, useEffect } from "react";

function ThemeToggle(){
  const[theme,setTheme]=useState("light");

  useEffect(()=>{
    const savedTheme=localStorage.getItem("theme");
    if(savedTheme)setTheme(savedTheme);
  },[]);

  useEffect(()=>{
    document.body.className = theme;
    localStorage.setItem("theme", theme);
  },[theme]);

  const toggleTheme=()=>{
    setTheme(theme==="light"?"dark":"light");
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>Current Theme: {theme}</h2>
      <button onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>
    </div>
  );
}

export default ThemeToggle;
