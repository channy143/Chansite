import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Code2, Palette, Rocket, Lightbulb, Heart } from 'lucide-react';

interface StoryCard {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  gradient: string;
  accentColor: string;
  image: string;
}

const storyCards: StoryCard[] = [
  {
    id: 1,
    title: 'PASSION',
    subtitle: 'Where It All Began',
    description: 'My journey started with a curious mind and a laptop. From early experiments with code to building full-fledged applications, passion has been the driving force behind every project I undertake.',
    icon: <Heart className="w-8 h-8" />,
    gradient: 'from-[#ff810a]/20 via-[#ff6b35]/30 to-[#ff4757]/20',
    accentColor: '#ff810a',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=800&fit=crop',
  },
  {
    id: 2,
    title: 'DESIGN',
    subtitle: 'Crafting Experiences',
    description: 'I believe design is not just how it looks, but how it works. Every pixel is intentional, every interaction meaningful. I strive to create interfaces that feel intuitive and delightful.',
    icon: <Palette className="w-8 h-8" />,
    gradient: 'from-[#8da0ce]/20 via-[#a78bfa]/30 to-[#818cf8]/20',
    accentColor: '#8da0ce',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=800&fit=crop',
  },
  {
    id: 3,
    title: 'INNOVATION',
    subtitle: 'Pushing Boundaries',
    description: 'Staying ahead means embracing change. I constantly explore emerging technologies and creative solutions to solve complex problems in elegant ways.',
    icon: <Lightbulb className="w-8 h-8" />,
    gradient: 'from-[#73bfc4]/20 via-[#5eead4]/30 to-[#2dd4bf]/20',
    accentColor: '#73bfc4',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=800&fit=crop',
  },
  {
    id: 4,
    title: 'CODE',
    subtitle: 'Building The Future',
    description: 'Clean, maintainable code is my foundation. I architect solutions that scale, using modern frameworks and best practices to bring ideas to life.',
    icon: <Code2 className="w-8 h-8" />,
    gradient: 'from-[#ff810a]/20 via-[#fbbf24]/30 to-[#f59e0b]/20',
    accentColor: '#fbbf24',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=800&fit=crop',
  },
  {
    id: 5,
    title: 'IMPACT',
    subtitle: 'Making A Difference',
    description: 'Technology should serve people. I focus on creating solutions that have real-world impact, helping businesses grow and users achieve their goals.',
    icon: <Rocket className="w-8 h-8" />,
    gradient: 'from-[#8da0ce]/20 via-[#73bfc4]/30 to-[#5eead4]/20',
    accentColor: '#73bfc4',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=800&fit=crop',
  },
];

export default function About(): React.ReactElement {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const x = useTransform(scrollYProgress, [0, 1], ['0%', `-${(storyCards.length - 1) * 100}%`]);

  return (
    <section ref={sectionRef} id="about" className="relative">
      {/* Section Header */}
      <div className="py-20 px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <span className="text-white font-medium tracking-widest text-sm uppercase mb-4 block">
            Get To Know Me
          </span>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight text-white">
            My <span className="text-[#ff810a]">Story</span>
          </h2>
          <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Scroll to explore the chapters of my journey as a creative developer
          </p>
        </motion.div>
      </div>

      {/* Horizontal Scroll Container */}
      <div ref={containerRef} className="h-[500vh] relative">
        <div className="sticky top-0 h-screen overflow-hidden">
          {/* Progress Bar */}
          <div className="absolute top-8 left-1/2 -translate-x-1/2 z-50 w-64 h-1 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#73bfc4] via-[#ff810a] to-[#8da0ce]"
              style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
            />
          </div>

          {/* Progress Indicators */}
          <div className="absolute top-16 left-1/2 -translate-x-1/2 z-50 flex gap-3">
            {storyCards.map((_, index) => (
              <motion.div
                key={index}
                className="w-2 h-2 rounded-full bg-white/30"
                style={{
                  backgroundColor: useTransform(
                    scrollYProgress,
                    [index / storyCards.length, (index + 1) / storyCards.length],
                    ['rgba(255,255,255,0.3)', storyCards[index].accentColor]
                  ),
                }}
              />
            ))}
          </div>

          {/* Horizontal Track */}
          <motion.div
            style={{ x }}
            className="flex h-full relative"
          >
            {storyCards.map((card, index) => (
              <div
                key={card.id}
                className="min-w-full h-screen flex items-center justify-center p-6 lg:p-12"
              >
                <div className={`relative w-full max-w-6xl h-[70vh] rounded-3xl overflow-hidden bg-gradient-to-br ${card.gradient} backdrop-blur-xl border border-white/10`}>
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-30">
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage: `radial-gradient(circle at 2px 2px, ${card.accentColor}20 1px, transparent 0)`,
                        backgroundSize: '40px 40px',
                      }}
                    />
                  </div>

                  {/* Content Grid */}
                  <div className="relative z-10 h-full grid lg:grid-cols-2 gap-8 p-8 lg:p-16 items-center">
                    {/* Left: Text Content */}
                    <div className="space-y-6">
                      {/* Icon & Number */}
                      <div className="flex items-center gap-4">
                        <div
                          className="w-16 h-16 rounded-2xl flex items-center justify-center"
                          style={{ backgroundColor: `${card.accentColor}20`, color: card.accentColor }}
                        >
                          {card.icon}
                        </div>
                        <span
                          className="text-6xl font-bold opacity-20"
                          style={{ color: card.accentColor }}
                        >
                          0{index + 1}
                        </span>
                      </div>

                      {/* Title */}
                      <div>
                        <h3
                          className="text-7xl lg:text-8xl font-bold tracking-tighter mb-2"
                          style={{ color: card.accentColor }}
                        >
                          {card.title}
                        </h3>
                        <p className="text-xl text-white/80 font-medium tracking-wide">
                          {card.subtitle}
                        </p>
                      </div>

                      {/* Description */}
                      <p className="text-white/80 text-lg leading-relaxed max-w-lg">
                        {card.description}
                      </p>

                      {/* Decorative Line */}
                      <div
                        className="h-1 w-24 rounded-full"
                        style={{ backgroundColor: card.accentColor }}
                      />
                    </div>

                    {/* Right: Image */}
                    <div className="relative h-full min-h-[300px] lg:min-h-0">
                      <div className="absolute inset-0 rounded-2xl overflow-hidden">
                        <img
                          src={card.image}
                          alt={card.title}
                          className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-500"
                        />
                        <div
                          className="absolute inset-0"
                          style={{
                            background: `linear-gradient(135deg, transparent 0%, ${card.accentColor}30 100%)`,
                          }}
                        />
                      </div>

                      {/* Floating Badge */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                        className="absolute -bottom-4 -left-4 lg:bottom-8 lg:-left-8 bg-black/60 backdrop-blur-md px-6 py-3 rounded-full border border-white/10"
                      >
                        <span className="text-white font-medium">Chapter {index + 1}</span>
                      </motion.div>
                    </div>
                  </div>

                  {/* Corner Decoration */}
                  <div
                    className="absolute top-0 right-0 w-32 h-32 opacity-20"
                    style={{
                      background: `radial-gradient(circle at top right, ${card.accentColor}, transparent 70%)`,
                    }}
                  />
                </div>
              </div>
            ))}
          </motion.div>

          {/* Scroll Hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 text-white/50"
          >
            <span className="text-sm font-medium">Scroll to explore</span>
            <motion.div
              animate={{ x: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              →
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
