import {  getDatabase, ref, set } from "firebase/database";
import React, { useState } from "react";
import { app } from "../../firebase";
import learning from "../../assets/img/learning.jpg"; // ✅ correct path





const db = getDatabase(app)


const Signup = () => {


const [name, setName]= useState("");
const [email, setEmail]= useState("");
const [password, setPassword]= useState("");

const HANDLESIGNUP = () => {
  // signup ka kaam karo
  alert("Signup successful!");

  // input fields reset
  setEmail("");
  setPassword("");
};






const putData = () => {
  set(ref(db, "users/" + name), {
    id: Math.floor(Math.random() * 100),
    name,
    email,
    password,
  })
    .then(() => {
      alert("Data saved successfully!");
      setName("");
      setEmail("");
      setPassword("");

    })

    
    .catch((error) => {
      console.error("Error Saving data ", error);
  setEmail("");
  setPassword("");



    });
};  
  return (
    
    <div style={{backgroundColor:"black"}}>
     
    <img src={learning} style={{width:"1500px", height:"550px", display:"flex"}} alt="" />    
      <h1  style={{marginLeft:"600px", marginTop:"55px", color:"white"}}>Signup KFC  </h1> 
    
 <input
  style={{
    display: "block",
    margin: "20px auto", // Center horizontally
    padding: "10px", // Inner space
    width: "300px", // Fixed width
    textAlign: "center", // Text center align
    fontSize: "16px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
  }}
  placeholder="Enter Name"
  value={name}
  onChange={(e) => setName(e.target.value)}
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

      <button  style={{
    display: "block",
    margin: "20px auto",
    padding: "10px",
    width: "300px",
    textAlign: "center",
    fontSize: "25px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
    backgroundColor:"green",
    color:"White",
    fontWeight:"bold",
  }} onClick={putData}>Sign Up</button>

  




    </div>

    
  )
}

export  default Signup
