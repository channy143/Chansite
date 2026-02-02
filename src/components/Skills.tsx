'use client';
import { useState } from 'react';
import ParallaxSection from './ui/parallax-section';
import { StaggerContainer, StaggerItem } from './ui/animated-text';

const mainSkills = [
  {
    name: 'React',
    color: '#61DAFB',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=300&fit=crop',
    description: 'Building interactive UIs with components',
  },
  {
    name: 'TypeScript',
    color: '#3178C6',
    image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=300&fit=crop',
    description: 'Type-safe JavaScript development',
  },
  {
    name: 'Node.js',
    color: '#339933',
    image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=300&fit=crop',
    description: 'Server-side JavaScript runtime',
  },
  {
    name: 'Python',
    color: '#3776AB',
    image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=300&fit=crop',
    description: 'Versatile programming for all domains',
  },
  {
    name: 'HTML',
    color: '#E34F26',
    image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=400&h=300&fit=crop',
    description: 'Structure and semantics of the web',
  },
  {
    name: 'VB.NET',
    color: '#512BD4',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop',
    description: 'Windows application development',
  },
];

const secondarySkills = [
  {
    name: 'Figma',
    color: '#F24E1E',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop',
    description: 'Collaborative design and prototyping',
  },
  {
    name: 'PostgreSQL',
    color: '#336791',
    image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=400&h=300&fit=crop',
    description: 'Advanced open-source database',
  },
];

const codeSnippet = `const developer = {
  name: 'Christian Salinas',
  role: 'Full Stack Developer',
  skills: [
    'React', 'TypeScript', 'Node.js',
    'Python', 'HTML', 'VB.NET',
    'Figma', 'PostgreSQL'
  ],
  passion: 'Building things that matter',
  
  createAwesomeStuff: () => {
    return 'Innovative solutions delivered';
  }
};

// Always learning, always growing
export default developer;`;

interface Skill {
  name: string;
  color: string;
  image: string;
  description: string;
}

interface SkillCardProps {
  skill: Skill;
  hoveredSkill: string | null;
  setHoveredSkill: (name: string | null) => void;
}

const SkillCard = ({ skill, hoveredSkill, setHoveredSkill }: SkillCardProps) => (
  <div
    className="group relative h-56 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
    onMouseEnter={() => setHoveredSkill(skill.name)}
    onMouseLeave={() => setHoveredSkill(null)}
  >
    {/* Background gradient overlay */}
    <div
      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      style={{
        background: `linear-gradient(135deg, ${skill.color}20 0%, transparent 60%)`,
      }}
    />

    {/* Image container */}
    <div className="relative h-28 overflow-hidden">
      <img
        src={skill.image}
        alt={skill.name}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div 
        className="absolute inset-0 opacity-60 group-hover:opacity-40 transition-opacity duration-300"
        style={{
          background: `linear-gradient(to bottom, transparent 0%, ${skill.color}40 100%)`,
        }}
      />
    </div>
    
    {/* Content */}
    <div className="relative z-10 p-4 flex flex-col justify-between h-[calc(100%-7rem)]">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <div
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: skill.color }}
          />
          <span className="text-xs text-gray-400 uppercase tracking-wider">
            Skill
          </span>
        </div>
        <h3
          className="text-xl font-bold text-white transition-colors duration-300"
          style={{ color: hoveredSkill === skill.name ? skill.color : 'white' }}
        >
          {skill.name}
        </h3>
      </div>
      
      <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
        {skill.description}
      </p>
    </div>

    {/* Animated border glow */}
    <div
      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
      style={{
        boxShadow: `inset 0 0 0 1px ${skill.color}40, 0 0 30px ${skill.color}20`,
      }}
    />

    {/* Corner accent */}
    <div
      className="absolute -bottom-10 -right-10 w-32 h-32 rounded-full opacity-0 group-hover:opacity-30 transition-all duration-500 group-hover:scale-150"
      style={{ backgroundColor: skill.color }}
    />
  </div>
);

const Skills = () => {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <ParallaxSection id="skills" className="bg-gray-900/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <StaggerContainer className="text-center mb-16" staggerDelay={0.1}>
          <StaggerItem>
            <h2 className="text-4xl sm:text-8xl font-bold text-white mb-4">
              <span className="text-[#73bfc4]">Skills</span>
            </h2>
          </StaggerItem>
          <StaggerItem>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Technologies and tools I use to bring ideas to life
            </p>
          </StaggerItem>
        </StaggerContainer>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Main Skills Grid (6 skills) */}
          <StaggerContainer className="grid grid-cols-2 gap-4" staggerDelay={0.08}>
            {mainSkills.map((skill, index) => (
              <StaggerItem key={index}>
                <SkillCard skill={skill} hoveredSkill={hoveredSkill} setHoveredSkill={setHoveredSkill} />
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Right: Code Snippet + Secondary Skills */}
          <div className="space-y-4">
            <StaggerContainer staggerDelay={0.15}>
              <StaggerItem>
                <div className="relative rounded-xl overflow-hidden bg-[#1e1e1e] border border-gray-700 shadow-2xl">
                  {/* Window controls */}
                  <div className="flex items-center gap-2 px-3 py-2 bg-[#252526] border-b border-gray-700">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                    <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                    <div className="w-3 h-3 rounded-full bg-[#27ca40]" />
                    <span className="ml-3 text-xs text-gray-400 font-mono">developer.ts</span>
                  </div>
                  
                  {/* Code content - compact */}
                  <div className="p-4 overflow-x-auto">
                    <pre className="text-xs font-mono leading-relaxed">
                      <code className="text-gray-300">
                        {codeSnippet.split('\n').map((line, i) => (
                          <div key={i} className="flex">
                            <span className="text-gray-600 select-none w-6 text-right pr-3">
                              {i + 1}
                            </span>
                            <span
                              dangerouslySetInnerHTML={{
                                __html: line
                                  .replace(/const|return|export default/g, '<span class="text-[#569cd6]">$&</span>')
                                  .replace(/developer|string|array|function/g, '<span class="text-[#4ec9b0]">$&</span>')
                                  .replace(/name|role|skills|passion|createAwesomeStuff/g, '<span class="text-[#9cdcfe]">$&</span>')
                                  .replace(/'[^']*'/g, '<span class="text-[#ce9178]">$&</span>')
                                  .replace(/\/\/.*$/gm, '<span class="text-[#6a9955]">$&</span>')
                                  .replace(/{|}|[|]|\(|\)/g, '<span class="text-[#ffd700]">$&</span>')
                              }}
                            />
                          </div>
                        ))}
                      </code>
                    </pre>
                  </div>

                  {/* Glow effect */}
                  <div className="absolute top-0 right-0 w-48 h-48 bg-[#73bfc4]/10 rounded-full blur-3xl pointer-events-none" />
                </div>
              </StaggerItem>
            </StaggerContainer>

            {/* Secondary Skills below code snippet */}
            <StaggerContainer className="grid grid-cols-2 gap-4" staggerDelay={0.08}>
              {secondarySkills.map((skill, index) => (
                <StaggerItem key={index}>
                  <SkillCard skill={skill} hoveredSkill={hoveredSkill} setHoveredSkill={setHoveredSkill} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </ParallaxSection>
  );
};

export default Skills;
