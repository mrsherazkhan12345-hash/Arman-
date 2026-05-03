import { Facebook, Instagram, Twitter, Phone, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';

export function Footer() {
  const [settings, setSettings] = useState<any>(null);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const docSnap = await getDoc(doc(db, 'settings', 'main'));
        if (docSnap.exists()) {
          setSettings(docSnap.data());
        }
      } catch (error) {
        console.error('Error loading footer settings:', error);
      }
    };
    fetchSettings();
  }, []);

  return (
    <footer className="bg-black text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand & Owner */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-2xl font-bold tracking-tighter uppercase mb-6 block">
              Quick<span className="text-orange-600">Pick</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              Your destination for the most exclusive and quality fashion pieces. Curated with style, delivered with care.
            </p>
            
            {settings?.ownerName && (
              <div className="mb-8 p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-2">
                  <ShieldCheck className="w-4 h-4 text-orange-600" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Verified Store Owner</span>
                </div>
                <p className="text-lg font-black uppercase tracking-tight text-white mb-0.5">{settings.ownerName}</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-orange-600">{settings.ownerRole || 'Owner & CEO'}</p>
              </div>
            )}

            <div className="flex space-x-5">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-8">Shop</h4>
            <ul className="space-y-4">
              <li><Link to="/categories/shoes" className="text-gray-400 hover:text-white transition-colors text-sm">Shoes</Link></li>
              <li><Link to="/categories/bags" className="text-gray-400 hover:text-white transition-colors text-sm">Bags</Link></li>
              <li><Link to="/categories/watches" className="text-gray-400 hover:text-white transition-colors text-sm">Watches</Link></li>
              <li><Link to="/categories/clothing" className="text-gray-400 hover:text-white transition-colors text-sm">Clothing</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-8">Admin</h4>
            <ul className="space-y-4">
              <li><Link to="/admin/login" className="text-gray-400 hover:text-white transition-colors text-sm text-[10px] uppercase font-black tracking-widest">Admin Dashboard</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">Help & Support</Link></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Partner Program</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-8">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3 text-gray-400 text-sm">
                <Phone className="w-4 h-4 text-orange-600" />
                <span>{settings?.contactPhone || '+92 332 0717326'}</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400 text-sm">
                <Mail className="w-4 h-4 text-orange-600" />
                <span className="break-all">{settings?.contactEmail || 'support@quickpick.com'}</span>
              </li>
              <li className="flex items-start space-x-3 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-orange-600 flex-shrink-0 mt-1" />
                <span>{settings?.address || 'Islamabad, Pakistan'}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs">
          <p>© {new Date().getFullYear()} QUICK PICK. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">PRIVACY POLICY</a>
            <a href="#" className="hover:text-white transition-colors">TERMS OF USE</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
