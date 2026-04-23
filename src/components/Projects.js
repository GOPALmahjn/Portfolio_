import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Github, ExternalLink } from 'lucide-react';

const Projects = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  const projects = [
    {
      title: 'Cloth Collection Website',
      description: 'E-commerce platform with product catalog, shopping cart, and secure checkout. E-commerce platform with product catalog, shopping cart, and secure checkout. E-commerce platform with product catalog, shopping cart, and secure checkout.',
       image: '👕',
      tech: ['React.js', 'Javascript', 'Bootstrap','LocalStorage'],
      github: 'https://github.com/GOPALmahjn/Gopal_Cloth_Collection-',
      live: 'https://gopalmahjn.github.io/Gopal_Cloth_Collection-/', 
    },
    {
      title: 'Jellery Collection Website',
      description: 'Real-time analytics dashboard with interactive charts and data visualization.',
      image: '💎',
      tech: ['Angular', 'TypeScript', 'Chart.js','HTML & CSS','LocalStorage'],
      github: 'https://github.com/GOPALmahjn/Gopal_Jewellers',
      live: 'https://gopalmahjn.github.io/Gopal_Jewellers/',
    },
    {
      title: 'Karmaas Brand Webite',
      description: 'Collaborative task management tool with real-time updates and team collaboration features.',
      image: '🏷️',
      tech: ['Angular', 'TypeScript', 'Chart.js','HTML & CSS','LocalStorage'],
      github: 'https://github.com/GOPALmahjn/Karmaas_Website',
      live: 'https://gopalmahjn.github.io/Karmaas_Website/',
    },
    // {
    //   title: 'AI Chat Interface',
    //   description: 'Beautiful chat interface with AI integration and message history management.',
    //   image: '💬',
    //   tech: ['React', 'Next.js', 'OpenAI API', 'Tailwind'],
    //   github: 'https://github.com',
    //   live: 'https://example.com',
    // },
    // {
    //   title: 'Design System',
    //   description: 'Comprehensive design system with reusable components and detailed documentation.',
    //   image: '🎨',
    //   tech: ['React', 'Storybook', 'TypeScript', 'Tailwind'],
    //   github: 'https://github.com',
    //   live: 'https://example.com',
    // },
    // {
    //   title: 'Music Streaming App',
    //   description: 'Full-featured music streaming platform with playlist management and player controls.',
    //   image: '🎵',
    //   tech: ['React', 'Web Audio API', 'Express', 'PostgreSQL'],
    //   github: 'https://github.com',
    //   live: 'https://example.com',
    // },
  ];

  return (
    <section id="projects" className="relative py-24 overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 mesh-gradient opacity-40" style={{ zIndex: -1 }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Featured <span className="text-purple-glow">Projects</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              A selection of my best work showcasing creativity, innovation, and technical excellence
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative overflow-hidden rounded-2xl"
              >
                {/* Card Background with Glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-glow/10 to-blue-glow/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Card Container */}
                <div className="relative glass rounded-2xl p-6 h-full flex flex-col hover-glow">
                  {/* Image/Icon */}
                  <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                    {project.image}
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold mb-2 text-white group-hover:text-purple-light transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 flex-grow">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-3 py-1 rounded-full bg-purple-glow/20 text-purple-light border border-purple-glow/30"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 px-4 py-2 rounded-lg border border-purple-glow/30 text-purple-light hover:bg-purple-glow/10 flex items-center justify-center gap-2 transition-all"
                    >
                      <Github size={16} />
                      <span className="text-sm font-semibold">Code</span>
                    </motion.a>
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-glow to-blue-glow text-white flex items-center justify-center gap-2 hover:shadow-glow-lg transition-all"
                    >
                      <ExternalLink size={16} />
                      <span className="text-sm font-semibold">Live</span>
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View All Projects */}
          <motion.div variants={itemVariants} className="text-center mt-16">
            <motion.a
              href="https://github.com/GOPALmahjn"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-8 py-3 rounded-lg border-2 border-purple-glow text-purple-glow font-bold hover:bg-purple-glow/10 transition-all"
            >
              View All Projects on GitHub
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
