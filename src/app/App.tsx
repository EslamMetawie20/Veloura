import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from '../context/LanguageContext';
import { InvitationLoader } from './routes';
import '../styles/index.css';

function App() {
  console.log("Veloura Multi-Template System Rendering...");
  
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          {/* Support both root and /veloura/ prefixes for flexibility */}
          <Route path="/veloura/:slug" element={<InvitationLoader />} />
          <Route path="/:slug" element={<InvitationLoader />} />
          
          {/* Default redirect to demo if no slug provided */}
          <Route path="/" element={<Navigate to="/veloura/demo" replace />} />
          
          {/* Handle any other routes */}
          <Route path="*" element={<Navigate to="/veloura/demo" replace />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
