// pages/ExamPage.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const exams = [
  "JEE", "NEET", "GATE", "USPC", "TNPSC", "HSC", "SSLC"
];

const ExamPage = () => {
  const [selectedExam, setSelectedExam] = useState("");
  const navigate = useNavigate();

  const handleContinue = () => {
    if (!selectedExam) {
      alert("Please select an exam!");
      return;
    }
    navigate("/user-info"); // navigate to user info page
  };

  return (
    <div className="container">
      <h1>Select Your Exam</h1>
      <div className="language-list">
        {exams.map((exam) => (
          <div
            key={exam}
            className={`language-item ${selectedExam === exam ? "selected" : ""}`}
            onClick={() => setSelectedExam(exam)}
          >
            {exam}
          </div>
        ))}
      </div>

      <button className="continue-btn" onClick={handleContinue}>
        Continue
      </button>
    </div>
  );
};

export default ExamPage;
