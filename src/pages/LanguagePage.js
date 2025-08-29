// pages/LanguagePage.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// Language list with initials as "logos"
const languages = [
  { code: "en", name: "English", english: "English", letter: "E" },
  { code: "hi", name: "हिन्दी", english: "Hindi", letter: "ह" },
  { code: "ta", name: "தமிழ்", english: "Tamil", letter: "த" },
  { code: "te", name: "తెలుగు", english: "Telugu", letter: "త" },
  { code: "bn", name: "বাংলা", english: "Bengali", letter: "ব" },
  { code: "kn", name: "ಕನ್ನಡ", english: "Kannada", letter: "ಕ" },
  { code: "ml", name: "മലയാളം", english: "Malayalam", letter: "മ" },
  { code: "mr", name: "मराठी", english: "Marathi", letter: "म" },
  { code: "gu", name: "ગુજરાતી", english: "Gujarati", letter: "ગ" },
  { code: "pa", name: "ਪੰਜਾਬੀ", english: "Punjabi", letter: "ਪ" },
  // Add more languages as needed
];

const LanguagePage = () => {
  const [selectedLang, setSelectedLang] = useState("");
  const navigate = useNavigate();

  const handleContinue = () => {
    if (!selectedLang) {
      alert("Please select a language!");
      return;
    }
    navigate("/auth");
  };

  return (
    <div className="container">
      <h1>
        Choose Your Language <span role="img" aria-label="network">🌐</span>
      </h1>

      <div className="language-list">
        {languages.map((lang) => (
          <div
            key={lang.code}
            className={`language-item ${selectedLang === lang.code ? "selected" : ""}`}
            onClick={() => setSelectedLang(lang.code)}
          >
            <div className="language-text">
              {lang.name}
              <span>{lang.english}</span>
            </div>

            {/* Language initial as logo */}
            <div className="language-logo">{lang.letter}</div>
          </div>
        ))}
      </div>

      <button className="continue-btn" onClick={handleContinue}>
        Continue
      </button>
    </div>
  );
};

export default LanguagePage;
