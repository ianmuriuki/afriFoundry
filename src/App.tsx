import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import WhatWeDo from './components/WhatWeDo';
import Dream from './components/Dream';
import JoinUs from './components/JoinUs';
import Team from './components/Team';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';

function App() {
  const [authModalOpen, setAuthModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <Toaster position="top-right" />
      <Header onLoginClick={() => setAuthModalOpen(true)} />
      <main>
        <Hero />
        <About />
        <WhatWeDo />
        <Dream />
        <JoinUs />
        <Team />
      </main>
      <Footer />
      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </div>
  );
}

export default App;
