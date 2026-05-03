import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Mail, Lock, LogIn, ArrowRight, Github, Chrome } from 'lucide-react';
import { auth, db } from '../lib/firebase';
import { signInWithPopup, GoogleAuthProvider, signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { doc, setDoc } from 'firebase/firestore';

export function Profile() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      navigate('/');
    } catch (error) {
      console.error(error);
    }
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        const { user } = await createUserWithEmailAndPassword(auth, email, password);
        // Create initial profile if needed
        await setDoc(doc(db, 'users', user.uid), {
          email: user.email,
          createdAt: new Date().toISOString(),
        });
      }
      navigate('/');
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (user) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20">
        <div className="bg-white rounded-3xl border border-gray-100 shadow-2xl overflow-hidden">
          <div className="bg-black p-12 text-center text-white">
            <div className="w-24 h-24 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl font-black uppercase">
              {user.email?.[0]}
            </div>
            <h1 className="text-3xl font-black uppercase tracking-tighter mb-2">{user.displayName || 'Guest User'}</h1>
            <p className="text-gray-400 font-mono text-sm tracking-wider uppercase">{user.email}</p>
          </div>
          <div className="p-12 space-y-8">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-8 bg-gray-50 rounded-2xl">
                   <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4">Total Orders</h3>
                   <p className="text-4xl font-black text-gray-900">0</p>
                </div>
                <div className="p-8 bg-gray-50 rounded-2xl">
                   <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4">Profile Status</h3>
                   <p className="text-4xl font-black text-orange-600 uppercase">Active</p>
                </div>
             </div>
             <button 
              onClick={() => auth.signOut()}
              className="w-full py-5 border-2 border-black text-black font-bold uppercase tracking-[0.3em] rounded-2xl hover:bg-black hover:text-white transition-all transform active:scale-95"
             >
               Sign Out
             </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4 bg-gray-50/50">
      <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-[40px] shadow-2xl shadow-gray-200 overflow-hidden"
      >
        <div className="p-10 md:p-14">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-black text-gray-900 uppercase tracking-tighter mb-4">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className="text-gray-500 text-sm font-medium uppercase tracking-widest">
              Please enter your details to continue
            </p>
          </div>

          <form onSubmit={handleAuth} className="space-y-6">
            <div className="space-y-4">
              <div className="relative group">
                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-orange-600 transition-colors" />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full pl-14 pr-6 py-5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-orange-600 transition-all font-medium"
                />
              </div>
              <div className="relative group">
                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-orange-600 transition-colors" />
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full pl-14 pr-6 py-5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-orange-600 transition-all font-medium"
                />
              </div>
            </div>

            <button
              disabled={loading}
              className="w-full py-5 bg-black text-white rounded-2xl font-bold uppercase tracking-[0.25em] hover:bg-orange-600 transition-all transform active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3"
            >
              {isLogin ? 'Sign In' : 'Join Now'}
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <div className="mt-8 flex flex-col space-y-4">
            <div className="relative flex items-center justify-center">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-gray-100"></span>
              </div>
              <span className="relative flex-shrink-0 px-4 bg-white text-[10px] uppercase tracking-widest font-bold text-gray-300">Or Continue With</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button onClick={handleGoogleLogin} className="flex items-center justify-center gap-3 py-4 bg-gray-50 rounded-2xl border border-gray-100 hover:bg-white hover:border-gray-200 hover:shadow-sm transition-all font-bold text-xs uppercase tracking-widest">
                <Chrome className="w-4 h-4" />
                Google
              </button>
              <button disabled className="flex items-center justify-center gap-3 py-4 bg-gray-50 rounded-2xl border border-gray-100 opacity-50 cursor-not-allowed font-bold text-xs uppercase tracking-widest">
                <Github className="w-4 h-4" />
                Github
              </button>
            </div>

            <p className="text-center text-sm font-bold uppercase tracking-widest mt-8 text-gray-400">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="ml-2 text-orange-600 hover:underline underline-offset-4"
              >
                {isLogin ? 'Sign Up' : 'Log In'}
              </button>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
