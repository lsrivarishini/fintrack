import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { 
  Wallet, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, 
  Zap, Coffee, ShoppingBag, Home, Plus, Minus, MessageCircle, X, Send, 
  AlertTriangle, Edit2, Check
} from 'lucide-react';

const mockChartData = [
  { name: 'Mon', balance: 4000 },
  { name: 'Tue', balance: 3800 },
  { name: 'Wed', balance: 4200 },
  { name: 'Thu', balance: 4100 },
  { name: 'Fri', balance: 4500 },
  { name: 'Sat', balance: 4400 },
  { name: 'Sun', balance: 4800 },
];

const initialTransactions = [
  { id: 1, name: 'Starbucks', category: 'Dining', amount: -5.40, icon: Coffee, color: '#f59e0b' },
  { id: 2, name: 'Amazon', category: 'Shopping', amount: -64.20, icon: ShoppingBag, color: '#ec4899' },
  { id: 3, name: 'Salary', category: 'Income', amount: 3200.00, icon: TrendingUp, color: '#10b981' },
  { id: 4, name: 'Rent', category: 'Housing', amount: -1200.00, icon: Home, color: '#6366f1' },
];

const COLORS = ['#f59e0b', '#ec4899', '#6366f1', '#10b981', '#ef4444', '#8b5cf6'];

const SummaryCard = ({ title, amount, change, isPositive, icon: Icon, delay, alert }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ scale: 1.05, rotateX: 10, rotateY: -10, zIndex: 10, boxShadow: alert ? '0 25px 50px -12px rgba(239, 68, 68, 0.4)' : '0 25px 50px -12px rgba(139, 92, 246, 0.4)' }}
    transition={{ default: { delay, duration: 0.5 }, hover: { type: 'spring', stiffness: 300 } }}
    className={`glass-card ${alert ? 'pulse-error' : ''}`}
    style={{ 
      padding: '24px', flex: 1, minWidth: '250px', transformStyle: 'preserve-3d', perspective: '1000px',
      border: alert ? '1px solid rgba(239, 68, 68, 0.5)' : undefined
    }}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
      <div>
        <p className="text-secondary" style={{ fontSize: '0.9rem', marginBottom: '5px' }}>{title}</p>
        <h3 style={{ fontSize: '1.8rem', color: alert ? '#ef4444' : 'inherit' }}>${amount.toLocaleString()}</h3>
      </div>
      <div style={{ background: 'rgba(255,255,255,0.05)', padding: '10px', borderRadius: '10px' }}>
        <Icon size={20} color={alert ? '#ef4444' : "white"} />
      </div>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.9rem' }}>
      {change !== undefined && (
        <>
          <span style={{ display: 'flex', alignItems: 'center', color: isPositive ? '#10b981' : '#ef4444' }}>
            {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
            {Math.abs(change)}%
          </span>
          <span className="text-secondary">vs last month</span>
        </>
      )}
    </div>
  </motion.div>
);

const Dashboard = () => {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [budget, setBudget] = useState(2000);
  const [isEditingBudget, setIsEditingBudget] = useState(false);
  const [budgetInput, setBudgetInput] = useState(budget);
  
  // Form State
  const [showForm, setShowForm] = useState(false);
  const [formType, setFormType] = useState('expense');
  const [newTx, setNewTx] = useState({ name: '', amount: '', category: 'General' });

  // Chatbot State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { sender: 'ai', text: 'Hi Jane! Ask me about your spending or budget.' }
  ]);

  // Computed values
  const totalIncome = transactions.filter(t => t.amount > 0).reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = Math.abs(transactions.filter(t => t.amount < 0).reduce((sum, t) => sum + t.amount, 0));
  const totalBalance = totalIncome - totalExpenses;

  // AI Insights Generation
  const generateInsights = () => {
    let insights = [];
    if (totalExpenses > budget) {
      insights.push({
        title: "⚠️ Budget Exceeded",
        desc: `You've exceeded your monthly budget by $${(totalExpenses - budget).toFixed(2)}. Try cutting back!`,
        alert: true
      });
    } else if (totalExpenses > budget * 0.8) {
      insights.push({
        title: "⚠️ Nearing Budget Limit",
        desc: `You've spent ${((totalExpenses / budget) * 100).toFixed(0)}% of your budget. Only $${(budget - totalExpenses).toFixed(2)} left.`,
        alert: true
      });
    } else {
      insights.push({
        title: "🌟 Great Saving",
        desc: "You are well within your budget! Keep it up to save more.",
        alert: false
      });
    }

    const expensesByCategory = transactions.filter(t => t.amount < 0).reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
      return acc;
    }, {});
    
    if (Object.keys(expensesByCategory).length > 0) {
      const highestCategory = Object.keys(expensesByCategory).reduce((a, b) => expensesByCategory[a] > expensesByCategory[b] ? a : b);
      insights.push({
        title: "📊 Spending Trend",
        desc: `Your highest expense is on ${highestCategory} ($${expensesByCategory[highestCategory].toFixed(2)}). Try reducing spending here.`,
        alert: false
      });
    }

    return insights;
  };

  const insights = generateInsights();
  const pieData = Object.entries(
    transactions.filter(t => t.amount < 0).reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));

  const handleAddTransaction = (e) => {
    e.preventDefault();
    if (!newTx.name || !newTx.amount) return;
    
    let amount = parseFloat(newTx.amount);
    if (formType === 'expense') amount = -Math.abs(amount);
    else amount = Math.abs(amount);

    const newTransaction = {
      id: Date.now(),
      name: newTx.name,
      amount,
      category: newTx.category,
      icon: formType === 'expense' ? ShoppingBag : TrendingUp,
      color: formType === 'expense' ? '#ec4899' : '#10b981'
    };

    setTransactions([newTransaction, ...transactions]);
    setNewTx({ name: '', amount: '', category: 'General' });
    setShowForm(false);
  };

  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMessage = { sender: 'user', text: chatInput };
    setChatMessages(prev => [...prev, userMessage]);

    // Simple AI Logic
    let aiResponse = "I'm not sure about that. Try asking about 'budget', 'food', or 'savings'.";
    const lowerInput = chatInput.toLowerCase();
    
    if (lowerInput.includes('budget')) {
      aiResponse = `Your current budget is $${budget}. You have spent $${totalExpenses.toFixed(2)}.`;
    } else if (lowerInput.includes('food') || lowerInput.includes('dining')) {
      const foodSpent = transactions.filter(t => t.category === 'Dining' && t.amount < 0).reduce((sum, t) => sum + Math.abs(t.amount), 0);
      aiResponse = `You have spent $${foodSpent.toFixed(2)} on Dining.`;
    } else if (lowerInput.includes('save') || lowerInput.includes('saving')) {
      aiResponse = `You can save $${(totalIncome - totalExpenses).toFixed(2)} this month based on your current spending.`;
    }

    setTimeout(() => {
      setChatMessages(prev => [...prev, { sender: 'ai', text: aiResponse }]);
    }, 600);
    
    setChatInput('');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      style={{ display: 'flex', flexDirection: 'column', gap: '30px', paddingBottom: '50px', position: 'relative' }}
    >
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '15px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '5px' }}>Dashboard</h1>
          <p className="text-secondary">Welcome back, Jane. Here's your financial overview.</p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '5px' }} onClick={() => { setFormType('income'); setShowForm(true); }}>
            <Plus size={16} /> Add Income
          </button>
          <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '5px', background: 'rgba(239, 68, 68, 0.2)', border: '1px solid rgba(239, 68, 68, 0.4)' }} onClick={() => { setFormType('expense'); setShowForm(true); }}>
            <Minus size={16} /> Add Expense
          </button>
        </div>
      </div>

      {/* Add Transaction Modal/Form inline */}
      <AnimatePresence>
        {showForm && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="glass-card"
            style={{ padding: '20px', overflow: 'hidden' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
              <h3>Add {formType === 'income' ? 'Income' : 'Expense'}</h3>
              <button onClick={() => setShowForm(false)} style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer' }}><X size={20} /></button>
            </div>
            <form onSubmit={handleAddTransaction} style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
              <div style={{ flex: 1, minWidth: '150px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.85rem' }}>Name/Title</label>
                <input type="text" className="input-glass" value={newTx.name} onChange={e => setNewTx({...newTx, name: e.target.value})} placeholder="e.g. Salary, Groceries" required />
              </div>
              <div style={{ flex: 1, minWidth: '100px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.85rem' }}>Amount ($)</label>
                <input type="number" step="0.01" className="input-glass" value={newTx.amount} onChange={e => setNewTx({...newTx, amount: e.target.value})} placeholder="0.00" required />
              </div>
              <div style={{ flex: 1, minWidth: '150px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.85rem' }}>Category</label>
                <select className="input-glass" value={newTx.category} onChange={e => setNewTx({...newTx, category: e.target.value})} style={{ WebkitAppearance: 'none' }}>
                  {formType === 'income' ? (
                    <><option>Salary</option><option>Bonus</option><option>Other Income</option></>
                  ) : (
                    <><option>Dining</option><option>Shopping</option><option>Housing</option><option>Transportation</option><option>General</option></>
                  )}
                </select>
              </div>
              <button type="submit" className="btn-primary" style={{ height: '42px', padding: '0 25px' }}>Submit</button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Summary Cards */}
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        <SummaryCard title="Total Balance" amount={totalBalance} isPositive={totalBalance >= 0} icon={Wallet} delay={0.1} />
        <SummaryCard title="Total Income" amount={totalIncome} isPositive={true} icon={TrendingUp} delay={0.2} />
        <SummaryCard title="Total Expenses" amount={totalExpenses} alert={totalExpenses > budget} icon={TrendingDown} delay={0.3} />
        
        {/* Budget Setting Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="glass-card"
          style={{ padding: '24px', flex: 1, minWidth: '250px' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
            <div>
              <p className="text-secondary" style={{ fontSize: '0.9rem', marginBottom: '5px' }}>Monthly Budget</p>
              {isEditingBudget ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '1.5rem' }}>$</span>
                  <input 
                    type="number" 
                    value={budgetInput} 
                    onChange={e => setBudgetInput(e.target.value)}
                    style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', padding: '5px 10px', borderRadius: '5px', fontSize: '1.5rem', width: '100px' }} 
                  />
                  <button onClick={() => { setBudget(parseFloat(budgetInput)); setIsEditingBudget(false); }} className="btn-primary" style={{ padding: '8px' }}><Check size={16} /></button>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <h3 style={{ fontSize: '1.8rem' }}>${budget.toLocaleString()}</h3>
                  <button onClick={() => setIsEditingBudget(true)} style={{ background: 'transparent', border: 'none', color: 'var(--accent-primary)', cursor: 'pointer' }}><Edit2 size={16} /></button>
                </div>
              )}
            </div>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '10px', borderRadius: '10px' }}>
              <Zap size={20} color="white" />
            </div>
          </div>
          <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden', marginTop: '15px' }}>
             <div style={{ height: '100%', width: `${Math.min((totalExpenses/budget)*100, 100)}%`, background: totalExpenses > budget ? '#ef4444' : 'var(--accent-primary)', transition: 'width 0.5s ease' }}></div>
          </div>
        </motion.div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '20px' }}>
        
        {/* Main Chart */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="glass-card"
          style={{ padding: '24px', gridColumn: 'span 2' }}
        >
          <h3 style={{ marginBottom: '20px' }}>Cash Flow</h3>
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent-primary)" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="var(--accent-primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" tick={{fill: '#a1a1aa'}} axisLine={false} tickLine={false} />
                <YAxis stroke="rgba(255,255,255,0.3)" tick={{fill: '#a1a1aa'}} axisLine={false} tickLine={false} tickFormatter={(val) => `$${val}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(20,20,25,0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: 'white' }}
                />
                <Area type="monotone" dataKey="balance" stroke="var(--accent-primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorBalance)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Dynamic Category Pie Chart */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="glass-card"
          style={{ padding: '24px' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
             <h3 style={{ fontSize: '1.2rem' }}>Expenses By Category</h3>
          </div>
          {pieData.length > 0 ? (
            <div style={{ height: '250px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(20,20,25,0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                    itemStyle={{ color: 'white' }}
                    formatter={(value) => `$${value.toFixed(2)}`}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center', marginTop: '10px' }}>
                 {pieData.map((entry, index) => (
                   <div key={entry.name} style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.8rem' }}>
                     <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: COLORS[index % COLORS.length] }}></div>
                     {entry.name}
                   </div>
                 ))}
              </div>
            </div>
          ) : (
            <p className="text-secondary" style={{ textAlign: 'center', marginTop: '50px' }}>No expenses to show.</p>
          )}
        </motion.div>

        {/* Dynamic AI Insights Card */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="glass-card"
          style={{ padding: '24px', position: 'relative', overflow: 'hidden' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <div style={{ background: 'rgba(139, 92, 246, 0.2)', padding: '8px', borderRadius: '8px' }}>
              <Zap color="var(--accent-primary)" size={20} />
            </div>
            <h3 style={{ fontSize: '1.2rem' }}>AI Insights</h3>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {insights.map((insight, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6 + (idx * 0.1) }}
                style={{ 
                  background: insight.alert ? 'rgba(239, 68, 68, 0.1)' : 'rgba(255,255,255,0.03)', 
                  padding: '15px', borderRadius: '8px',
                  border: insight.alert ? '1px solid rgba(239, 68, 68, 0.3)' : '1px solid rgba(255,255,255,0.05)'
                }}
              >
                <h4 style={{ fontSize: '0.95rem', marginBottom: '5px', color: insight.alert ? '#ef4444' : 'inherit', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  {insight.alert && <AlertTriangle size={14} />} {insight.title}
                </h4>
                <p className="text-secondary" style={{ fontSize: '0.85rem', lineHeight: '1.5' }}>
                  {insight.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Transactions */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="glass-card"
          style={{ padding: '24px', gridColumn: 'span 2' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3>Recent Transactions</h3>
            <span className="text-secondary" style={{ fontSize: '0.9rem' }}>{transactions.length} total</span>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxHeight: '300px', overflowY: 'auto', paddingRight: '10px' }}>
            {transactions.slice(0, 10).map((tx) => (
              <motion.div 
                key={tx.id} 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <div style={{ background: `${tx.color}20`, padding: '10px', borderRadius: '10px' }}>
                    {tx.icon && typeof tx.icon !== 'string' ? <tx.icon color={tx.color} size={20} /> : <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: tx.color }}></div>}
                  </div>
                  <div>
                    <h4 style={{ fontWeight: '500' }}>{tx.name}</h4>
                    <p className="text-secondary" style={{ fontSize: '0.8rem' }}>{tx.category}</p>
                  </div>
                </div>
                <div style={{ fontWeight: '600', color: tx.amount > 0 ? '#10b981' : 'white' }}>
                  {tx.amount > 0 ? '+' : ''}{tx.amount.toFixed(2)}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>

      {/* Floating Chatbot Widget */}
      <div style={{ position: 'fixed', bottom: '30px', right: '30px', zIndex: 100 }}>
        <AnimatePresence>
          {isChatOpen && (
            <motion.div 
               initial={{ opacity: 0, y: 50, scale: 0.9 }}
               animate={{ opacity: 1, y: 0, scale: 1 }}
               exit={{ opacity: 0, y: 50, scale: 0.9 }}
               className="glass-card"
               style={{ width: '300px', height: '400px', marginBottom: '15px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
            >
              <div style={{ padding: '15px', background: 'var(--accent-gradient)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h4 style={{ margin: 0, color: 'white', display: 'flex', alignItems: 'center', gap: '5px' }}><MessageCircle size={16} /> AI Assistant</h4>
                <button onClick={() => setIsChatOpen(false)} style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer' }}><X size={16} /></button>
              </div>
              <div style={{ flex: 1, padding: '15px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {chatMessages.map((msg, i) => (
                  <div key={i} style={{ 
                    alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                    background: msg.sender === 'user' ? 'var(--accent-primary)' : 'rgba(255,255,255,0.1)',
                    padding: '8px 12px', borderRadius: '15px', maxWidth: '80%', fontSize: '0.9rem'
                  }}>
                    {msg.text}
                  </div>
                ))}
              </div>
              <form onSubmit={handleChatSubmit} style={{ padding: '10px', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', gap: '10px' }}>
                <input 
                  type="text" 
                  value={chatInput} 
                  onChange={e => setChatInput(e.target.value)} 
                  placeholder="Ask something..."
                  className="input-glass"
                  style={{ flex: 1, padding: '8px 12px', height: '35px' }}
                />
                <button type="submit" className="btn-primary" style={{ padding: '8px', height: '35px', width: '35px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Send size={16} /></button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
        
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsChatOpen(!isChatOpen)}
          style={{
            width: '60px', height: '60px', borderRadius: '50%', background: 'var(--accent-gradient)',
            border: 'none', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 10px 25px rgba(139, 92, 246, 0.5)', cursor: 'pointer', float: 'right'
          }}
        >
          {isChatOpen ? <X size={24} /> : <MessageCircle size={24} />}
        </motion.button>
      </div>

    </motion.div>
  );
};

export default Dashboard;
