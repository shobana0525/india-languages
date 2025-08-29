import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LanguagePage from "./pages/LanguagePage";
import AuthPage from "./pages/AuthPage";
import ExamPage from "./pages/ExamPage";
import UserInfoPage from "./pages/UserInfoPage";
import './style.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LanguagePage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/exams" element={<ExamPage />} />
        <Route path="/user-info" element={<UserInfoPage />} />
      </Routes>
    </Router>
  );
}

export default App;
