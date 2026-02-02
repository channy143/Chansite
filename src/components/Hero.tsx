import { ArrowDown, Github, Instagram, Facebook } from 'lucide-react';
import { StaggerContainer, StaggerItem } from './ui/animated-text';

interface HeroProps {
  introComplete?: boolean;
}

const Hero = ({ introComplete = false }: HeroProps) => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <StaggerContainer className="text-center" staggerDelay={0.15} enabled={introComplete}>
          <StaggerItem>
            <h1 
              className="text-[140px] sm:text-[200px] lg:text-[260px] font-normal text-white -mb-4 sm:-mb-6 lg:-mb-8 tracking-wider drop-shadow-2xl leading-none"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              CHANSITE
            </h1>
          </StaggerItem>
          <StaggerItem>
            <p 
              className="max-w-xl mx-auto text-white/90 text-base sm:text-lg mb-10 leading-relaxed mt-2"
              style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
            >
              Hi, I’m Christian Salinas - your creative developer crafting immersive digital experiences. 
              Passionate about design, code, and the space between.
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <a
                href="#projects"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold rounded-full hover:bg-white/20 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-full hover:border-white hover:bg-white/10 transition-all duration-300"
              >
                Get In Touch
              </a>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="flex items-center justify-center gap-6">
              <a
                href="https://github.com/channy143"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-all duration-300"
              >
                <Github size={24} />
              </a>
              <a
                href="https://www.instagram.com/sallynas143/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-all duration-300"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://web.facebook.com/christian.salinas.958287"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-all duration-300"
              >
                <Facebook size={24} />
              </a>
            </div>
          </StaggerItem>
        </StaggerContainer>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 hover:text-white transition-colors animate-bounce"
      >
        <ArrowDown size={32} />
      </a>
    </section>
  );
};

export default Hero;
