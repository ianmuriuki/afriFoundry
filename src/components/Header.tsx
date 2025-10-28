import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-scroll';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  onLoginClick: () => void;
}

export default function Header({ onLoginClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', to: 'home' },
    { name: 'About', to: 'about' },
    { name: 'What We Do', to: 'what-we-do' },
    { name: 'D.R.E.A.M.', to: 'dream' },
    { name: 'Join Us', to: 'join' },
    { name: 'Team', to: 'team' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-soft z-50">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="home" smooth duration={500} className="cursor-pointer">
          <h1 className="text-2xl font-semibold text-primary">AfriFoundry</h1>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              smooth
              duration={500}
              spy
              activeClass="border-b-2 border-primary"
              className="text-secondary cursor-pointer hover:text-primary transition-colors duration-300 pb-1"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <button
          onClick={onLoginClick}
          className="hidden md:block px-6 py-2 bg-primary text-white rounded-full hover:shadow-warm transition-all duration-300 hover:-translate-y-0.5 animate-pulse"
        >
          Join Us
        </button>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-primary"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-16 right-0 bottom-0 w-64 bg-white shadow-warm md:hidden"
          >
            <div className="flex flex-col p-6 gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  smooth
                  duration={500}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-secondary cursor-pointer hover:text-primary transition-colors duration-300 text-lg"
                >
                  {link.name}
                </Link>
              ))}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onLoginClick();
                }}
                className="px-6 py-2 bg-primary text-white rounded-full hover:shadow-warm transition-all duration-300"
              >
                Join Us
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
