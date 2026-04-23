import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Mail, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: 'https://github.com/GOPALmahjn', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/gopal-mahajan-9a719b222/', label: 'LinkedIn' },
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: Mail, href: 'mailto:gopalmahajantech18@gmail.com', label: 'Email' },
  ];

  const quickLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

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
      transition: { duration: 0.6 },
    },
  };

  return (
    <footer className="relative bg-gradient-to-t from-dark-bg via-dark-bg/90 to-transparent py-16 border-t border-dark-border">
      {/* Glow Effect */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-glow/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {/* Brand Section */}
            <motion.div variants={itemVariants} className="col-span-full md:col-span-1">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-2xl font-bold bg-gradient-to-r from-purple-glow via-blue-glow to-pink-400 bg-clip-text text-transparent mb-4"
              >
                Gopal Mahajan
              </motion.div>
              <p className="text-gray-400 text-sm">
                Creative frontend developer crafting beautiful digital experiences with modern technologies.
              </p>
            </motion.div>

            {/* Quick Links */}
            <motion.div variants={itemVariants} className="col-span-full md:col-span-1">
              <h4 className="font-bold mb-4 text-white">Quick Links</h4>
              <div className="space-y-2">
                {quickLinks.map(({ label, href }) => (
                  <motion.a
                    key={label}
                    href={href}
                    whileHover={{ x: 5 }}
                    className="block text-gray-400 hover:text-purple-light transition-colors text-sm"
                  >
                    → {label}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Services */}
            <motion.div variants={itemVariants} className="col-span-full md:col-span-1">
              <h4 className="font-bold mb-4 text-white">Services</h4>
              <div className="space-y-2">
                {['Web Design', 'Development', 'UI/UX Design', 'Optimization'].map((service) => (
                  <p key={service} className="text-gray-400 text-sm">
                    → {service}
                  </p>
                ))}
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div variants={itemVariants} className="col-span-full md:col-span-1">
              <h4 className="font-bold mb-4 text-white">Get In Touch</h4>
              <div className="space-y-2 text-sm">
                <p className="text-gray-400">
                  Email: <span className="text-purple-light">gopalmahajantech18@gmail.com</span>
                </p>
                <p className="text-gray-400">
                  Phone: <span className="text-purple-light">+91 9340864608</span>
                </p>
                <p className="text-gray-400">
                  Location: <span className="text-purple-light">Khargone, Madhya Pradesh, India</span>
                </p>
              </div>
            </motion.div>
          </div>

          {/* Divider */}
          <motion.div
            variants={itemVariants}
            className="h-px bg-gradient-to-r from-transparent via-purple-glow to-transparent my-12"
          />

          {/* Bottom Section */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col md:flex-row justify-between items-center gap-6"
          >
            {/* Left */}
            <div className="text-gray-400 text-sm text-center md:text-left">
              <p>
                © {currentYear} Gopal Mahajan. Made with{' '}
                <motion.span
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="inline-block text-red-500"
                >
                  <Heart size={14} className="inline" />
                </motion.span>
                {' '}and React.
              </p>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 rounded-full glass hover-glow transition-all"
                  title={label}
                >
                  <Icon className="w-5 h-5 text-purple-glow hover:text-blue-glow transition-colors" />
                </motion.a>
              ))}
            </div>

            {/* Right */}
            <div className="text-gray-500 text-xs">
              Designed & Built by <span className="text-purple-glow font-semibold">Gopal Mahajan</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
