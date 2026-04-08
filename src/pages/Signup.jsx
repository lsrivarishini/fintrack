import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Activity } from 'lucide-react';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    if(name && email && password) {
      navigate('/dashboard');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}
    >
      <div style={{ position: 'absolute', top: '20%', right: '20%', width: '300px', height: '300px', background: 'var(--accent-primary)', filter: 'blur(150px)', opacity: 0.3, borderRadius: '50%', zIndex: -1 }}></div>
      <div style={{ position: 'absolute', bottom: '20%', left: '20%', width: '300px', height: '300px', background: 'var(--accent-secondary)', filter: 'blur(150px)', opacity: 0.3, borderRadius: '50%', zIndex: -1 }}></div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9, rotateX: 15 }}
        animate={{ opacity: 1, scale: 1, rotateX: 0 }}
        whileHover={{ scale: 1.02, rotateX: 5, rotateY: -5, boxShadow: '0 25px 50px -12px rgba(139, 92, 246, 0.4)' }}
        transition={{ default: { duration: 0.5, ease: "easeOut" }, hover: { type: 'spring', stiffness: 300 } }}
        className="glass-panel"
        style={{ width: '100%', maxWidth: '450px', padding: '50px 40px', display: 'flex', flexDirection: 'column', alignItems: 'center', transformStyle: 'preserve-3d', perspective: '1000px' }}
      >
        <div style={{ background: 'var(--accent-gradient)', borderRadius: '50%', padding: '12px', marginBottom: '24px' }}>
          <Activity color="white" size={32} />
        </div>
        
        <h2 style={{ fontSize: '2rem', marginBottom: '10px' }}>Create an Account</h2>
        <p className="text-secondary" style={{ marginBottom: '40px', textAlign: 'center' }}>Start your journey to financial freedom</p>

        <form onSubmit={handleSignup} style={{ width: '100%' }}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input 
              type="text" 
              className="input-glass" 
              placeholder="Jane Doe" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input 
              type="email" 
              className="input-glass" 
              placeholder="you@example.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group" style={{ marginBottom: '30px' }}>
            <label className="form-label">Password</label>
            <input 
              type="password" 
              className="input-glass" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', padding: '14px', fontSize: '1rem' }}>
            Create Account
          </button>
        </form>

        <p className="text-secondary" style={{ marginTop: '30px', fontSize: '0.9rem' }}>
          Already have an account? <Link to="/login" className="text-gradient" style={{ textDecoration: 'none', fontWeight: 'bold' }}>Sign in</Link>
        </p>
      </motion.div>
    </motion.div>
  );
};

export default Signup;
