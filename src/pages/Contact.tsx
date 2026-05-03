import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send, Instagram, Facebook, Twitter } from 'lucide-react';
import React, { useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="pb-20">
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-[10px] font-bold text-orange-600 uppercase tracking-[0.5em] mb-4">Connect</p>
            <h1 className="text-5xl font-black text-gray-900 uppercase tracking-tighter mb-6">Get In Touch</h1>
            <p className="text-gray-500 font-light uppercase tracking-widest text-sm">We're here to help you with anything you need.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Info Cards */}
            <div className="lg:col-span-1 space-y-6">
              <div className="p-10 bg-white rounded-3xl border border-gray-100 shadow-sm">
                <Phone className="w-8 h-8 text-orange-600 mb-6" />
                <h3 className="text-lg font-bold uppercase tracking-tight mb-2">Phone</h3>
                <p className="text-gray-500 text-sm mb-4">Monday - Friday, 9am - 6pm</p>
                <p className="text-xl font-bold">+92 332 0717326</p>
              </div>
              <div className="p-10 bg-white rounded-3xl border border-gray-100 shadow-sm">
                <Mail className="w-8 h-8 text-orange-600 mb-6" />
                <h3 className="text-lg font-bold uppercase tracking-tight mb-2">Email</h3>
                <p className="text-gray-500 text-sm mb-4">Our support team is 24/7</p>
                <p className="text-xl font-bold">support@quickpick.com</p>
              </div>
              <div className="p-10 bg-white rounded-3xl border border-gray-100 shadow-sm">
                <div className="flex space-x-4">
                  <a href="#" className="p-3 bg-gray-50 rounded-xl hover:bg-black hover:text-white transition-all"><Instagram className="w-5 h-5" /></a>
                  <a href="#" className="p-3 bg-gray-50 rounded-xl hover:bg-black hover:text-white transition-all"><Facebook className="w-5 h-5" /></a>
                  <a href="#" className="p-3 bg-gray-50 rounded-xl hover:bg-black hover:text-white transition-all"><Twitter className="w-5 h-5" /></a>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2 bg-white p-10 md:p-16 rounded-3xl border border-gray-100 shadow-2xl shadow-gray-100">
              <h2 className="text-3xl font-black uppercase tracking-tight mb-10">Send us a message</h2>
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-20 text-center"
                >
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Send className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                  <p className="text-gray-500">We'll get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase mb-3 ml-1">Your Name</label>
                      <input
                        required
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-6 py-5 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-orange-600 transition-all font-medium"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase mb-3 ml-1">Email Address</label>
                      <input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full px-6 py-5 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-orange-600 transition-all font-medium"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-3 ml-1">Message</label>
                    <textarea
                      required
                      rows={6}
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full px-6 py-5 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-orange-600 transition-all font-medium resize-none"
                      placeholder="How can we help you?"
                    />
                  </div>
                  <button className="flex items-center justify-center gap-3 w-full md:w-auto px-12 py-5 bg-black text-white rounded-2xl font-bold uppercase tracking-[0.25em] hover:bg-orange-600 transition-all transform active:scale-[0.98]">
                    Send Message
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
