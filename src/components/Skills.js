import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Code2, Palette, Zap } from 'lucide-react';

const Skills = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  const skillCategories = [
    {
      icon: Code2,
      title: 'Frontend',
      skills: [
        { name: 'Angular', level: 90 },
        { name: 'React.js', level: 90 },
        { name: 'JavaScript', level: 90 },
        { name: 'TypeScript', level: 90 },
        { name: 'HTML5 & CSS3', level: 90 },
        { name: 'Tailwind CSS', level: 90 },
        { name: 'Bootstrap', level: 90 },
        
      ],
    },
    {
      icon: Palette,
      title: 'Backend / Database',
      skills: [
        { name: '.NET', level: 90 },
        { name: 'Postgresql', level: 90 },
        { name: 'MS SQL Server', level: 90 } 
          // { name: 'Figma', level: 85 },
      ],
    },
    {
      icon: Zap,
      title: 'Tools & Others',
      skills: [
        { name: 'Git & GitHub', level: 100 },
        { name: 'VSCode', level: 100 },
        { name: 'Visual Studio', level: 100 },
        // { name: 'RESTful APIs', level: 88 },
        // { name: 'Performance Optimization', level: 86 },
        // { name: 'Testing (Jest)', level: 82 },
      ],
    },
  ];

  return (
    <section id="skills" className="relative py-24 overflow-hidden" ref={ref}>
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
              Skills & <span className="text-purple-glow">Expertise</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Proficient in modern technologies and tools for building scalable web applications
            </p>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map(({ icon: Icon, title, skills }, i) => (
              <motion.div
                key={title}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="glass rounded-2xl p-8 hover-glow"
              >
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-3 rounded-lg bg-gradient-to-r from-purple-glow/20 to-blue-glow/20">
                    <Icon className="w-6 h-6 text-purple-glow" />
                  </div>
                  <h3 className="text-2xl font-bold">{title}</h3>
                </div>

                <div className="space-y-6">
                  {skills.map((skill, idx) => (
                    <motion.div key={skill.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: idx * 0.1 }}>
                      <div className="flex justify-between mb-2">
                        <span className="text-white font-medium">{skill.name}</span>
                        <span className="text-purple-glow font-semibold">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-dark-border rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                          transition={{ duration: 1, delay: idx * 0.1 }}
                          className="h-full bg-gradient-to-r from-purple-glow to-blue-glow rounded-full"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div variants={itemVariants} className="text-center mt-16">
            <p className="text-gray-400 mb-4">
              Want to see these skills in action?
            </p>
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-8 py-3 rounded-lg bg-gradient-to-r from-purple-glow to-blue-glow text-white font-bold hover:shadow-glow-lg transition-all duration-300"
            >
              Check My Projects
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
