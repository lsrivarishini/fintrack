import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'glass-panel py-3' : 'py-5 bg-transparent'}`} style={{ padding: scrolled ? '15px 40px' : '20px 40px', borderBottom: scrolled ? '' : '1px solid transparent' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1400px', margin: '0 auto' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <div className="pulse-animation" style={{ background: 'var(--accent-gradient)', borderRadius: '50%', padding: '8px' }}>
            <Activity color="white" size={24} />
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: '700', color: 'white' }}>FinAI Hub</span>
        </Link>
        
        <nav style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
          {location.pathname !== '/dashboard' && (
            <>
              <Link to="/login" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: '500', transition: 'var(--transition)' }}>Log in</Link>
              <Link to="/signup" className="btn-primary" style={{ textDecoration: 'none' }}>Get Started</Link>
            </>
          )}
          {location.pathname === '/dashboard' && (
            <Link to="/" className="btn-secondary" style={{ textDecoration: 'none' }}>Log Out</Link>
          )}
        </nav>
      </div>
    </motion.header>
  );
};

export default Navbar;
