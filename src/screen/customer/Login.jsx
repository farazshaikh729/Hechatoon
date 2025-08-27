import { getDatabase, ref, set } from "firebase/database";
import React, { useState } from "react";
import { app } from "../../firebase";
import learning from "../../assets/img/learning.jpg"; 

const db = getDatabase(app);

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Data save function
  const putData = () => {
    const userId = Math.floor(Math.random() * 1000); // ✅ yahan define kiya

    set(ref(db, "users/" + userId), {
      userid: userId,
      email,
      password,
    })
      .then(() => {
        alert("Data saved successfully!");
        setEmail("");    // ✅ inputs clear
        setPassword("");
      })
      .catch((error) => {
        console.error("Error Saving data ", error);
        setEmail("");
        setPassword("");
      });
  };

  return (
    <div style={{ backgroundColor: "black" }}>
      <img
        src={learning}
        style={{ width: "1500px", height: "550px", display: "flex" }}
        alt=""
      />
      <h1
        style={{ marginLeft: "700px", marginTop: "55px", color: "white" }}
      >
        LOgin KFC
      </h1>

      <input
        style={{
          display: "block",
          margin: "20px auto",
          padding: "10px",
          width: "300px",
          textAlign: "center",
          fontSize: "16px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          outline: "none",
        }}
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        style={{
          display: "block",
          margin: "20px auto",
          padding: "10px",
          width: "300px",
          textAlign: "center",
          fontSize: "16px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          outline: "none",
        }}
        placeholder="Enter Password"
        value={password}
        type="password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        style={{
          display: "block",
          margin: "20px auto",
          padding: "10px",
          width: "300px",
          textAlign: "center",
          fontSize: "25px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          outline: "none",
          backgroundColor: "blue",
          color: "White",
          fontWeight: "bold",
        }}
        onClick={putData}
      >
        Login
      </button>
    </div>
  );
};

export default Login;
