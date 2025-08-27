import React, { useState } from 'react';
import { getDatabase, ref, set } from "firebase/database";
import { app } from "./firebase";

const db = getDatabase(app);

const App = () => {
  // 🔸 States for input
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // 🔹 Save data to Firebase
  const putData = () => {
    const userId = Date.now(); // unique ID based on timestamp

    set(ref(db, `users/${userId}`), {
      email: email,
      password: password
    })
      .then(() => {
        alert("Data saved successfully!");
        setEmail("");
        setPassword("");
      })
      .catch((error) => {
        alert("Error saving data: " + error.message);
      });
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Firebase Email/Password Save</h1>

      {/* Email Input */}
      <input
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ marginBottom: '10px', padding: '8px', width: '250px' }}
      />
      <br />

      {/* Password Input */}
      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ marginBottom: '10px', padding: '8px', width: '250px' }}
      />
      <br />

      {/* Save Button */}
      <button onClick={putData} style={{ padding: '10px 20px' }}>
        Save to Firebase
      </button>
    </div>
  );
};

export default App;
