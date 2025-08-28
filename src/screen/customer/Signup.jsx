import { getDatabase, ref, set } from "firebase/database";
import React, { useState } from "react";
import { app } from "../../firebase";
import { useNavigate } from "react-router-dom";  // ✅ import navigation
import learning from "../../assets/img/learning.jpg";

const db = getDatabase(app);

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate(); // ✅ initialize navigation

  const putData = () => {
    set(ref(db, "users/" + name), {
      id: Math.floor(Math.random() * 100),
      name,
      email,
      password,
    })
      .then(() => {
        alert("Signup successful! ✅");
        setName("");
        setEmail("");
        setPassword("");

        // ✅ successful signup ke baad productlist page par redirect
        navigate("/Productlisting");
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
        style={{
          marginLeft: "700px",
          marginTop: "55px",
          color: "white",
        }}
      >
        Signup KFC
      </h1>

      <input
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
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
      />

      <input
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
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
      />

      <input
        placeholder="Enter Password"
        value={password}
        type="password"
        onChange={(e) => setPassword(e.target.value)}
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
      />

      <button
        onClick={putData}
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
          backgroundColor: "green",
          color: "White",
          fontWeight: "bold",
        }}
      >
        Sign Up
      </button>
    </div>
  );
};

export default Signup;
