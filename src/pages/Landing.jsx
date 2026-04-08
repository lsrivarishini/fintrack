import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, PieChart, Shield, Zap } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ scale: 1.05, rotateX: 10, rotateY: -10, boxShadow: '0 25px 50px -12px rgba(139, 92, 246, 0.4)' }}
    transition={{ default: { delay, duration: 0.5 }, hover: { type: 'spring', stiffness: 300 } }}
    className="glass-card" 
    style={{ padding: '30px', display: 'flex', flexDirection: 'column', gap: '15px', transformStyle: 'preserve-3d', perspective: '1000px' }}
  >
    <div style={{ background: 'rgba(139, 92, 246, 0.1)', width: '50px', height: '50px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Icon color="var(--accent-primary)" size={24} />
    </div>
    <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>{title}</h3>
    <p className="text-secondary" style={{ lineHeight: '1.6' }}>{description}</p>
  </motion.div>
);

const Landing = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      style={{ display: 'flex', flexDirection: 'column', gap: '100px', paddingBottom: '100px' }}
    >
      {/* Hero Section */}
      <section style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', paddingTop: '80px', gap: '30px' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ maxWidth: '800px' }}
        >
          <motion.div 
            className="pulse-animation" 
            style={{ display: 'inline-block', padding: '8px 16px', background: 'rgba(139, 92, 246, 0.1)', borderRadius: '20px', color: 'var(--accent-primary)', fontSize: '0.875rem', fontWeight: '600', marginBottom: '20px' }}>
            ✨ Introducing Personal Finance AI
          </motion.div>
          <h1 style={{ fontSize: '4.5rem', lineHeight: '1.1', marginBottom: '20px' }}>
            Master Your Money with <br/>
            <span className="text-gradient">Intelligent Insights</span>
          </h1>
          <p className="text-secondary" style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto 40px auto', lineHeight: '1.6' }}>
            Experience the future of financial tracking. Our premium platform uses advanced AI to analyze your spending and accelerate your wealth.
          </p>
          
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
            <Link to="/signup" className="btn-primary" style={{ padding: '16px 32px', fontSize: '1.1rem', textDecoration: 'none' }}>
              Start Tracking Free <ArrowRight size={20} />
            </Link>
            <Link to="/login" className="btn-secondary" style={{ padding: '16px 32px', fontSize: '1.1rem', textDecoration: 'none' }}>
              View Demo
            </Link>
          </div>
        </motion.div>

        {/* 3D Representation Element */}
        <motion.div 
          initial={{ opacity: 0, y: 50, rotateX: 20 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          style={{ width: '100%', maxWidth: '1000px', height: '400px', marginTop: '60px', perspective: '1000px' }}
        >
          <motion.div 
            animate={{ y: [0, -20, 0] }} 
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="glass-panel"
            style={{ 
              width: '100%', height: '100%', 
              background: 'linear-gradient(180deg, rgba(30, 30, 35, 0.8) 0%, rgba(20, 20, 25, 0.5) 100%)',
              borderTop: '1px solid rgba(255, 255, 255, 0.15)',
              boxShadow: '0 25px 50px -12px rgba(139, 92, 246, 0.25)',
              display: 'flex', flexDirection: 'column', padding: '40px',
              position: 'relative', overflow: 'hidden'
            }}
          >
            {/* Mock Dashboard UI element inside the 3D card */}
            <div style={{ display: 'flex', gap: '20px', height: '100%' }}>
              <div style={{ flex: 1, background: 'rgba(255,255,255,0.03)', borderRadius: '12px', padding: '20px' }}>
                <h4 className="text-secondary" style={{ marginBottom: '10px' }}>Total Balance</h4>
                <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>$45,231.89</div>
                <div style={{ marginTop: '20px', height: '150px', background: 'linear-gradient(180deg, rgba(139, 92, 246, 0.2) 0%, transparent 100%)', borderRadius: '8px', borderBottom: '2px solid var(--accent-primary)' }}></div>
              </div>
              <div style={{ flex: 1, background: 'rgba(255,255,255,0.03)', borderRadius: '12px', padding: '20px', border: '1px solid rgba(139, 92, 246, 0.3)' }}>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '15px' }}>
                  <Zap color="var(--accent-primary)" size={20} />
                  <h4 style={{ color: 'var(--text-primary)' }}>AI Insight</h4>
                </div>
                <p className="text-secondary">You spent 24% less on dining this month. Consider investing the $340 saved into your Vanguard index fund.</p>
              </div>
            </div>
            {/* Glowing orb in background */}
            <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '200px', height: '200px', background: 'var(--accent-primary)', filter: 'blur(100px)', opacity: 0.5, borderRadius: '50%', zIndex: -1 }}></div>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '15px' }}>Everything You Need</h2>
          <p className="text-secondary" style={{ fontSize: '1.1rem' }}>Powerful tools wrapped in an elegant, distractions-free interface.</p>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          <FeatureCard 
            icon={Zap} 
            title="AI-Powered Insights" 
            description="Our advanced algorithms analyze your habits to provide personalized, actionable financial advice tailored to your goals."
            delay={0.1}
          />
          <FeatureCard 
            icon={PieChart} 
            title="Visual Analytics" 
            description="Understand your wealth flow at a glance with beautiful, interactive charts and real-time metric trackers."
            delay={0.2}
          />
          <FeatureCard 
            icon={Shield} 
            title="Bank-grade Security" 
            description="Your data is encrypted and secure. We never sell your information and use enterprise-level standards to keep you safe."
            delay={0.3}
          />
        </div>
      </section>
    </motion.div>
  );
};

export default Landing;
