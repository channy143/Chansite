'use client';
import { useState, useEffect } from 'react';
import { Menu, X, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  introComplete?: boolean;
}

const Header = ({ introComplete = false }: HeaderProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
  ];

  return (
    <>
      <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={introComplete ? { y: 0, opacity: 1 } : { y: -100, opacity: 0 }}
      transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-gray-900/70 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a
            href="#home"
            className="text-xl font-bold text-white hover:text-white/80 transition-colors"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            Christian
          </a>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-white/90 hover:text-white font-medium transition-colors relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <button
              onClick={() => { setIsModalOpen(true); setIsMobileMenuOpen(false); }}
              className="px-4 py-2 bg-[#73bfc4] text-gray-900 font-semibold rounded-lg hover:bg-[#73bfc4]/80 transition-all duration-300"
            >
              Say Hello
            </button>
          </div>

          <button
            className="md:hidden p-2 text-white/90 hover:text-white transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden bg-black/90 backdrop-blur-md border-t border-white/10">
            <div className="px-4 py-3 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block py-2 text-white/90 hover:text-white font-medium transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <button
                onClick={() => { setIsModalOpen(true); setIsMobileMenuOpen(false); }}
                className="w-full mt-2 px-4 py-2 bg-[#73bfc4] text-gray-900 font-semibold rounded-lg hover:bg-[#73bfc4]/80 transition-all duration-300"
              >
                Say Hello
              </button>
            </div>
          </div>
        )}
      </nav>
    </motion.header>

    <AnimatePresence>
      {isModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={(e) => e.target === e.currentTarget && setIsModalOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-3xl p-8 max-w-md w-full border border-white/10 shadow-2xl relative overflow-hidden"
          >
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#73bfc4] to-[#5aa9ad] rounded-2xl flex items-center justify-center shadow-lg shadow-[#73bfc4]/30">
                      <Mail className="text-gray-900" size={24} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">Say Hello</h3>
                    <p className="text-white/50 text-sm">Let&apos;s work together</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsModalOpen(false)} 
                  className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-all duration-300 group"
                >
                  <X size={24} className="group-hover:rotate-90 transition-transform duration-300" />
                </button>
              </div>
            <form onSubmit={(e) => {
              e.preventDefault();
              const subject = `Hello from ${formData.name}`;
              const body = `Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`;
              window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=shirochan1106@gmail.com&su=${encodeURIComponent(subject)}&body=${body}`, '_blank');
              setIsModalOpen(false);
              setFormData({ name: '', email: '', message: '' });
            }} className="space-y-5">
              <div className="group">
                <label className="block text-sm font-medium text-white/70 mb-2 flex items-center gap-2">
                  <span className="w-1 h-4 bg-gradient-to-b from-[#73bfc4] to-[#5aa9ad] rounded-full" />
                  Your Name
                </label>
                <div className="relative">
                  <input 
                    type="text" 
                    required 
                    value={formData.name} 
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
                    className="w-full px-4 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-[#73bfc4] focus:bg-white/10 focus:ring-2 focus:ring-[#73bfc4]/20 outline-none transition-all duration-300" 
                    placeholder="John Doe" 
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-white/20">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="group">
                <label className="block text-sm font-medium text-white/70 mb-2 flex items-center gap-2">
                  <span className="w-1 h-4 bg-gradient-to-b from-[#ff810a] to-[#e67300] rounded-full" />
                  Your Email
                </label>
                <div className="relative">
                  <input 
                    type="email" 
                    required 
                    value={formData.email} 
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })} 
                    className="w-full px-4 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-[#ff810a] focus:bg-white/10 focus:ring-2 focus:ring-[#ff810a]/20 outline-none transition-all duration-300" 
                    placeholder="john@example.com" 
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-white/20">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="group">
                <label className="block text-sm font-medium text-white/70 mb-2 flex items-center gap-2">
                  <span className="w-1 h-4 bg-gradient-to-b from-[#8da0ce] to-[#7a8db8] rounded-full" />
                  Message
                </label>
                <div className="relative">
                  <textarea 
                    required 
                    rows={4} 
                    value={formData.message} 
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })} 
                    className="w-full px-4 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-[#8da0ce] focus:bg-white/10 focus:ring-2 focus:ring-[#8da0ce]/20 outline-none transition-all duration-300 resize-none" 
                    placeholder="Tell me about your project..." 
                  />
                </div>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit" 
                className="w-full py-4 bg-gradient-to-r from-[#73bfc4] to-[#5aa9ad] text-gray-900 font-bold rounded-xl hover:shadow-lg hover:shadow-[#73bfc4]/30 transition-all duration-300 flex items-center justify-center gap-3 group"
              >
                <span>Send via Gmail</span>
                <svg 
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </motion.button>
            </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
};

export default Header;
