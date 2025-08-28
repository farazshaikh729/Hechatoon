import { getDatabase, ref, set } from "firebase/database";
import React, { useState } from "react";
import { app } from "../../firebase";
import { useNavigate } from "react-router-dom";
import learning from "../../assets/img/learning.jpg";

const db = getDatabase(app);

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const putData = () => {
    const userId = Math.floor(Math.random() * 1000);

    set(ref(db, "users/" + userId), {
      userid: userId,
      email,
      password,
    })
      .then(() => {
        alert("Data saved successfully!");

        // ✅ Fields clear
        setEmail("");
        setPassword("");

        // ✅ Redirect after clear
        navigate("/productlist");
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
        Login KFC
      </h1>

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
        }}
      />

      <button
        onClick={putData}
        style={{
          display: "block",
          margin: "20px auto",
          padding: "10px",
          width: "300px",
          fontSize: "25px",
          backgroundColor: "blue",
          color: "white",
        }}
      >
        Login
      </button>

      <button
        onClick={() => navigate("/signup")}
        style={{
          display: "block",
          margin: "20px auto",
          padding: "10px",
          width: "300px",
          fontSize: "25px",
          backgroundColor: "blue",
          color: "white",
        }}
      >
        SignUp
      </button>
    </div>
  );
};

export default Login;
