import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Award, Zap, Target } from 'lucide-react';

const About = () => {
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
        delayChildren: 0.1,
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

  const stats = [
    { icon: Award, label: 'Experience', value: '1+ Years' },
    { icon: Zap, label: 'Projects', value: '10+' },
    { icon: Target, label: 'Clients', value: '1+' },
  ];

  return (
    <section id="about" className="relative py-24 overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 mesh-gradient opacity-40" style={{ zIndex: -1 }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          {/* Image Section */}
          <motion.div variants={itemVariants} className="relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 bg-gradient-to-r from-purple-glow to-blue-glow rounded-2xl blur-2xl opacity-50"
            />
            <div className="relative bg-dark-card rounded-2xl p-1 overflow-hidden">
              <div className="bg-dark-bg rounded-2xl p-8 aspect-square flex items-center justify-center">
                <div className="text-center space-y-4">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="text-6xl"
                  >
                    👋
                  </motion.div>
                  <p className="text-gray-400">Creative Developer</p>
                  <p className="text-sm text-gray-500">Frontend • Design • Animation</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div>
              <motion.h2
                variants={itemVariants}
                className="text-4xl md:text-5xl font-bold mb-4"
              >
                About <span className="text-purple-glow">Me</span>
              </motion.h2>
              <p className="text-gray-400 text-lg leading-relaxed">
               Frontend Developer with 1+ year of experience in Angular and React.js, building responsive and scalable web applications. Proficient in
integrating REST APIs, optimizing UI performance, and working with .NET and MS SQL backend services. Passionate about clean code
and user-focused design. Currently seeking growth opportunities in a product-based company.

              </p>
            </div>

            

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              {stats.map(({ icon: Icon, label, value }, i) => (
                <motion.div
                  key={label}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="glass rounded-xl p-4 text-center hover-glow"
                >
                  <Icon className="w-6 h-6 text-purple-glow mx-auto mb-2" />
                  <p className="text-sm text-gray-400">{label}</p>
                  <p className="text-xl font-bold text-purple-light">{value}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
