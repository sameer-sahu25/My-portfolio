import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Heart, Twitter } from 'lucide-react';
import { personalInfo } from '../data';

const Footer = () => {
  return (
    <footer className="py-24 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16 max-w-2xl">
          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-xl font-bold text-white tracking-tight">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: 'About', href: '#about' },
                { name: 'Projects', href: '#projects' },
                { name: 'Experience', href: '#about' },
                { name: 'Skills', href: '#skills' },
                { name: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-white/40 hover:text-white transition-colors duration-300 font-medium">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="space-y-6">
            <h4 className="text-xl font-bold text-white tracking-tight">Connect</h4>
            <div className="flex items-center gap-6 mb-6">
              {[
                { Icon: Github, href: personalInfo.github },
                { Icon: Linkedin, href: personalInfo.linkedin },
                { Icon: Twitter, href: "#" },
                { Icon: Mail, href: `mailto:${personalInfo.email}` },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/40 hover:text-white transition-all duration-300 hover:scale-110"
                >
                  {social.Icon && <social.Icon size={24} strokeWidth={1.5} />}
                </a>
              ))}
            </div>
            <p className="text-white/40 font-medium leading-relaxed max-w-xs">
              Open to new opportunities and collaborations
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-t border-white/5 pt-10">
          <p className="text-sm text-white/20 font-medium">
            © {new Date().getFullYear()} Sameer Sahu. All rights reserved.
          </p>
          <p className="text-sm text-white/20 flex items-center gap-2 font-medium">
            Built with <Heart className="text-primary/40 fill-primary/40" size={14} /> using React & Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
