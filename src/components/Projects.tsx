'use client';
import { ExternalLink, Github } from 'lucide-react';
import ParallaxSection from './ui/parallax-section';
import { StaggerContainer, StaggerItem } from './ui/animated-text';

const projects = [
  {
    title: 'E-Library System',
    description: 'A desktop-based library management system for organizing books, records, and borrower transactions efficiently using VB.NET technology.',
    image: 'bg-gradient-to-br from-[#512BD4] to-[#7c4dff]',
    tech: ['VB.NET', 'SQL Server', 'Windows Forms'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Jollibee ERP System',
    description: 'An academic enterprise resource planning system simulating sales, inventory, orders, and reports for restaurant business operations.',
    image: 'bg-gradient-to-br from-[#ff810a] to-[#ff6b35]',
    tech: ['VB.NET', 'MySQL', 'Crystal Reports'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Library Website',
    description: 'A web-based digital library platform allowing users to search, browse, and read books online with convenience.',
    image: 'bg-gradient-to-br from-[#73bfc4] to-[#2dd4bf]',
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'New Year Risky Surprise',
    description: 'A web-based otome-style confession game unlocked after completing a pug-themed endless running obstacle challenge.',
    image: 'bg-gradient-to-br from-[#f472b6] to-[#ec4899]',
    tech: ['React', 'JavaScript', 'CSS Animation'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'School Management System',
    description: 'A VB.NET academic information system for managing student records, grades, and simple transactions efficiently and securely.',
    image: 'bg-gradient-to-br from-[#8da0ce] to-[#6366f1]',
    tech: ['VB.NET', 'MS Access', 'Windows Forms'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Tutorial System',
    description: 'A beginner-friendly VB.NET tutorial management system demonstrating CRUD operations and database integration concepts clearly and practically.',
    image: 'bg-gradient-to-br from-[#10b981] to-[#059669]',
    tech: ['VB.NET', 'SQL Server', 'ADO.NET'],
    liveUrl: '#',
    githubUrl: '#',
  },
];

const Projects = () => {
  return (
    <ParallaxSection id="projects" className="bg-white/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <StaggerContainer className="text-center mb-16" staggerDelay={0.1}>
          <StaggerItem>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Featured <span className="text-gradient">Projects</span>
            </h2>
          </StaggerItem>
          <StaggerItem>
            <p className="text-gray-600 max-w-2xl mx-auto">
            A selection of my recent work across various projects and technologies.
            </p>
          </StaggerItem>
          <StaggerItem>
            <div className="w-20 h-1 bg-primary-600 mx-auto rounded-full mt-4" />
          </StaggerItem>
        </StaggerContainer>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" staggerDelay={0.1}>
          {projects.map((project, index) => (
            <StaggerItem key={index}>
              <div
                className="group bg-gray-50 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className={`h-48 ${project.image} flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                  <span className="text-white text-2xl font-bold opacity-80">{project.title}</span>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-white text-primary-600 text-xs font-medium rounded-full border border-primary-100"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-4">
                    <a
                      href={project.liveUrl}
                      className="flex items-center gap-2 text-gray-700 hover:text-primary-600 font-medium transition-colors"
                    >
                      <ExternalLink size={18} />
                      Live Demo
                    </a>
                    <a
                      href={project.githubUrl}
                      className="flex items-center gap-2 text-gray-700 hover:text-primary-600 font-medium transition-colors"
                    >
                      <Github size={18} />
                      Source Code
                    </a>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </ParallaxSection>
  );
};

export default Projects;
