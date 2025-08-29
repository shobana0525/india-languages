// pages/UserInfoPage.js
import React, { useState } from "react";

const states = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat",
  "Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh",
  "Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan",
  "Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal"
];

const UserInfoPage = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedState, setSelectedState] = useState("");

  const handleSubmit = () => {
    if (!fullName || !email || !selectedState) {
      alert("Please fill all fields!");
      return;
    }
    alert(`Submitted:\nName: ${fullName}\nEmail: ${email}\nState: ${selectedState}`);
    // Here you can navigate or submit to API
  };

  return (
    <div className="container">
      <h1>User Information</h1>

      <div className="user-input">
        <label>Full Name</label>
        <input
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Enter your full name"
        />

        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
        />

        <label>State</label>
        <select value={selectedState} onChange={(e) => setSelectedState(e.target.value)}>
          <option value="">Select your state</option>
          {states.map((state) => (
            <option key={state} value={state}>{state}</option>
          ))}
        </select>
      </div>

      <button className="continue-btn" onClick={handleSubmit}>
        Submit
      </button>
    </div>
  );
};

export default UserInfoPage;
