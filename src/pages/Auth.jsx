import React, { useState } from 'react';
import { Smartphone, Mail, Lock, ArrowRight, Github, Chrome } from 'lucide-react';
import { supabase } from '../lib/supabase';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        setMessage('Successfully logged in!');
      } else {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        setMessage('Check your email for the confirmation link!');
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 flex items-center justify-center container bg-white text-black">
      <div className="w-full max-w-[500px] p-10 relative overflow-hidden bg-white border rounded-3xl shadow-xl">
        <div className="text-center mb-10 flex flex-col items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-deep rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20">
            <Smartphone className="text-white" size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-bold font-heading">
              {isLogin ? 'Welcome Back | أهلاً بك' : 'Create Account | حساب جديد'}
            </h1>
            <p className="text-gray-500 mt-2">
              {isLogin ? 'Access your orders and reservations' : 'Join the Al-Sheikh family today'}
            </p>
          </div>
        </div>

        <form onSubmit={handleAuth} className="flex flex-col gap-5 relative z-10">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-500 ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full bg-white border rounded-xl py-3.5 pl-12 pr-4 focus:outline-none focus:border-primary transition-all text-black"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-500 ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white border rounded-xl py-3.5 pl-12 pr-4 focus:outline-none focus:border-primary transition-all text-black"
              />
            </div>
          </div>

          {message && (
            <div className={`p-3 rounded-lg text-sm ${message.includes('Success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {message}
            </div>
          )}

          <button 
            type="submit" 
            disabled={loading}
            className="btn-primary py-4 rounded-xl shadow-lg mt-2 disabled:opacity-50"
          >
            {loading ? 'Processing...' : isLogin ? 'Sign In' : 'Sign Up'}
            <ArrowRight size={20} />
          </button>
        </form>

        <div className="mt-8 text-center text-sm">
          <span className="text-gray-500">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
          </span>
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="ml-2 text-primary font-bold hover:underline"
          >
            {isLogin ? 'Sign Up' : 'Sign In'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;
