'use client';
import { Mail, MapPin, Send, Github, Instagram, Facebook } from 'lucide-react';
import { useState } from 'react';
import ParallaxSection from './ui/parallax-section';
import { StaggerContainer, StaggerItem } from './ui/animated-text';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  return (
    <ParallaxSection id="contact" className="bg-black/40 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <StaggerContainer className="text-center mb-16" staggerDelay={0.1}>
          <StaggerItem>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
              Get In <span className="text-[#73bfc4]">Touch</span>
            </h2>
          </StaggerItem>
          <StaggerItem>
            <p className="text-white/70 max-w-2xl mx-auto">
              Have a project in mind? Let's work together to bring your ideas to life
            </p>
          </StaggerItem>
          <StaggerItem>
            <div className="w-20 h-1 bg-[#73bfc4] mx-auto rounded-full mt-4" />
          </StaggerItem>
        </StaggerContainer>

        <StaggerContainer className="grid lg:grid-cols-2 gap-12" staggerDelay={0.15}>
          <StaggerItem>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0 border border-white/20">
                  <Mail className="text-[#73bfc4]" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Email</h3>
                  <p className="text-white/70">shirochan1106@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0 border border-white/20">
                  <MapPin className="text-[#ff810a]" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Location</h3>
                  <p className="text-white/70">Philippines</p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Follow Me</h3>
                <div className="flex gap-4">
                  <a
                    href="https://github.com/channy143"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white/80 hover:text-[#73bfc4] hover:bg-white/20 border border-white/20 transition-all duration-300"
                  >
                    <Github size={24} />
                  </a>
                  <a
                    href="https://www.instagram.com/sallynas143/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white/80 hover:text-[#ff810a] hover:bg-white/20 border border-white/20 transition-all duration-300"
                  >
                    <Instagram size={24} />
                  </a>
                  <a
                    href="https://web.facebook.com/christian.salinas.958287"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white/80 hover:text-[#8da0ce] hover:bg-white/20 border border-white/20 transition-all duration-300"
                  >
                    <Facebook size={24} />
                  </a>
                </div>
              </div>
            </div>
          </StaggerItem>

          <StaggerItem>
            <form onSubmit={handleSubmit} className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-white/90 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:border-[#73bfc4] focus:ring-2 focus:ring-[#73bfc4]/20 outline-none transition-all"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-white/90 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:border-[#73bfc4] focus:ring-2 focus:ring-[#73bfc4]/20 outline-none transition-all"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-white/90 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:border-[#73bfc4] focus:ring-2 focus:ring-[#73bfc4]/20 outline-none transition-all resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#73bfc4] text-gray-900 font-semibold rounded-xl hover:bg-[#73bfc4]/80 transition-all duration-300 hover:shadow-lg hover:shadow-[#73bfc4]/30 flex items-center justify-center gap-2"
                >
                  <Send size={20} />
                  Send Message
                </button>
              </div>
            </form>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </ParallaxSection>
  );
};

export default Contact;
