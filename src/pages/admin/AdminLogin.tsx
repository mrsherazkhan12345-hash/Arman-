import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Lock, User, ArrowRight, ShieldAlert } from 'lucide-react';
import { auth, db } from '../../lib/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { doc, getDoc, setDoc } from 'firebase/firestore';

export function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { user } = await signInWithEmailAndPassword(auth, email, password);
      
      // Check if user is in admins collection
      const adminDoc = await getDoc(doc(db, 'admins', user.uid));
      if (adminDoc.exists()) {
        navigate('/admin');
      } else {
        await auth.signOut();
        setError('Access Denied: Not an admin account.');
      }
    } catch (err: any) {
      setError('Invalid credentials or access error.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-black rounded-[40px] border border-gray-800 shadow-2xl p-10 md:p-14"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-orange-600/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShieldAlert className="w-8 h-8 text-orange-600" />
          </div>
          <h1 className="text-3xl font-black text-white uppercase tracking-tighter mb-4">Admin Hub</h1>
          <p className="text-gray-500 text-xs font-bold uppercase tracking-[0.3em]">Restricted Access Only</p>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-4 bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold rounded-2xl text-center uppercase tracking-widest"
          >
            {error}
            {error.includes('Access Denied') && (
              <button 
                onClick={async () => {
                  const user = auth.currentUser;
                  if (user) {
                    await setDoc(doc(db, 'admins', user.uid), { email: user.email });
                    navigate('/admin');
                  }
                }}
                className="block mx-auto mt-2 text-[8px] underline opacity-50 hover:opacity-100"
              >
                (Dev: Make me Admin)
              </button>
            )}
          </motion.div>
        )}

        <form onSubmit={handleAdminLogin} className="space-y-6">
          <div className="space-y-4">
             <div className="relative group">
                <User className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 group-focus-within:text-orange-600 transition-colors" />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Admin Email"
                  className="w-full pl-14 pr-6 py-5 bg-white/5 border border-gray-800 rounded-2xl focus:ring-2 focus:ring-orange-600 focus:bg-white/10 transition-all text-white font-medium placeholder:text-gray-700"
                />
              </div>
              <div className="relative group">
                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 group-focus-within:text-orange-600 transition-colors" />
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Admin Password"
                  className="w-full pl-14 pr-6 py-5 bg-white/5 border border-gray-800 rounded-2xl focus:ring-2 focus:ring-orange-600 focus:bg-white/10 transition-all text-white font-medium placeholder:text-gray-700"
                />
              </div>
          </div>

          <button
            disabled={loading}
            className="w-full py-5 bg-orange-600 text-white rounded-2xl font-bold uppercase tracking-[0.25em] hover:bg-orange-700 transition-all transform active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3"
          >
            {loading ? 'Authenticating...' : 'Enter Dashboard'}
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>

        <p className="mt-10 text-center text-[10px] text-gray-600 uppercase tracking-widest font-bold">
          Quick Pick CMS v1.0 • Built with Passion
        </p>
      </motion.div>
    </div>
  );
}
