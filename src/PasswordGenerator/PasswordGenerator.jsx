import React, { useState } from "react";
import "./PasswordGenerator.css";

function PasswordGenerator() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

     const generatePassword = () => {
        const chars ="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$!";
    
    let newPassword = "";

    for (let i = 0; i < 8; i++) {
      let randomIndex = Math.floor(Math.random() * chars.length);
      newPassword += chars[randomIndex];
    }

    setPassword(newPassword);
  };
  const copyPassword = () => {
  navigator.clipboard.writeText(password);
  alert("Password copied!");
};

  return (
    <div className= "password-container">
      <h1>Password Generator</h1>

       <input
        type= {showPassword ? "text" : "password"}
        value={password}
        readOnly
        placeholder="Your password"
      />

      <button onClick={generatePassword}>
        Generate Password
        </button>


 <button onClick={() => setShowPassword(!showPassword)}>
  {showPassword ? "Hide Password" : "Show Password"}
</button>

  <button onClick={copyPassword}>
  Copy Password
</button>
    
    </div>
  );
}

export default PasswordGenerator;