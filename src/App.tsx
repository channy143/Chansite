import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Footer from './components/Footer';
import Intro from './components/Intro';
import { ShaderGradientCanvas, ShaderGradient } from '@shadergradient/react';
import ScrollElement from './components/ui/scroll-animation';
import { useState } from 'react';

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [introComplete, setIntroComplete] = useState(false);

  const handleIntroComplete = () => {
    setShowIntro(false);
    setIntroComplete(true);
  };

  return (
    <div className="min-h-screen relative">
      {/* Fixed background that stays visible during scroll */}
      <div className="fixed inset-0 z-0">
        <ShaderGradientCanvas
          style={{
            width: '100%',
            height: '100%',
          }}
          pointerEvents='none'
        >
          <ShaderGradient
            animate='on'
            type='sphere'
            wireframe={false}
            shader='defaults'
            uTime={0}
            uSpeed={0.3}
            uStrength={0.3}
            uDensity={0.8}
            uFrequency={5.5}
            uAmplitude={3.2}
            positionX={-0.1}
            positionY={0}
            positionZ={0}
            rotationX={0}
            rotationY={130}
            rotationZ={70}
            color1='#73bfc4'
            color2='#ff810a'
            color3='#8da0ce'
            reflection={0.4}
            cAzimuthAngle={270}
            cPolarAngle={180}
            cDistance={0.5}
            cameraZoom={15.1}
            lightType='env'
            brightness={0.8}
            envPreset='city'
            grain='on'
            toggleAxis={false}
            zoomOut={false}
            enableTransition={false}
          />
        </ShaderGradientCanvas>
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {showIntro && <Intro onComplete={handleIntroComplete} />}

      <div className="relative z-10">
        <Header introComplete={introComplete} />
        <main>
          <Hero introComplete={introComplete} />
          <About />
          <ScrollElement direction="up" viewport={{ once: true, amount: 0.3 }}>
            <Skills />
          </ScrollElement>
          <ScrollElement direction="up" viewport={{ once: true, amount: 0.3 }}>
            <Projects />
          </ScrollElement>
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
