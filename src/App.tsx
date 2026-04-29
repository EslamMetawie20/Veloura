import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { InvitationLoader } from './app/routes';
import './styles/index.css';

function App() {
  console.log("App component rendering with React Router...");
  return (
    <LanguageProvider>
      <Router>
        <Routes>
          {/* Default landing page redirects to the specific invitation */}
          <Route path="/" element={<Navigate to="/malak-abdalla-2026" replace />} />
          
          {/* Dynamic route for invitations */}
          <Route path="/:slug" element={<InvitationLoader />} />
        </Routes>
      </Router>
    </LanguageProvider>
  );
}

export default App;
