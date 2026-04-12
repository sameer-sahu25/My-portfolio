import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalInfo } from '../data';
import { Send, Mail, MapPin, Linkedin, Github, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import DOMPurify from 'dompurify';

const Contact = () => {
  const formRef = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error'
  const [errorMessage, setErrorMessage] = useState('');
  const [lastSubmitTime, setLastSubmitTime] = useState(0);

  const [formData, setFormData] = useState({
    user_name: '',
    user_email: '',
    message: ''
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.user_name.trim()) {
      newErrors.user_name = 'Name is required';
    } else if (formData.user_name.length < 2) {
      newErrors.user_name = 'Name must be at least 2 characters';
    }

    if (!formData.user_email.trim()) {
      newErrors.user_email = 'Email is required';
    } else if (!emailRegex.test(formData.user_email)) {
      newErrors.user_email = 'Please enter a valid email address';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Rate Limiting: 1 minute between submissions
    const now = Date.now();
    if (now - lastSubmitTime < 60000) {
      const remainingSeconds = Math.ceil((60000 - (now - lastSubmitTime)) / 1000);
      setSubmitStatus('error');
      setErrorMessage(`Please wait ${remainingSeconds} seconds before sending another message.`);
      return;
    }

    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);
    setErrorMessage('');

    // Sanitization
    const sanitizedData = {
      user_name: DOMPurify.sanitize(formData.user_name),
      user_email: DOMPurify.sanitize(formData.user_email),
      message: DOMPurify.sanitize(formData.message),
      to_email: 'sameer.sahu989826@gmail.com'
    };

    try {
      // Note: In a real environment, you'd use your actual EmailJS IDs
      // For this task, I'm setting up the structure.
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey || serviceId.includes('your_') || templateId.includes('your_') || publicKey.includes('your_')) {
        throw new Error('Email service keys are missing or still using placeholders. Please update your .env file with real keys from EmailJS.');
      }

      await emailjs.send(
        serviceId,
        templateId,
        sanitizedData,
        publicKey
      );

      setSubmitStatus('success');
      setFormData({ user_name: '', user_email: '', message: '' });
      setLastSubmitTime(Date.now());
      
      // Clear success message after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (error) {
      console.error('Full EmailJS Error Object:', error);
      const errorMessageText = error?.text || error?.message || JSON.stringify(error) || 'Failed to send message. Please try again later.';
      setSubmitStatus('error');
      setErrorMessage(errorMessageText);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-32 bg-[#121212] relative overflow-hidden">
       {/* Decorative Scribbles */}
       <motion.div 
        animate={{ x: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 5 }}
        className="absolute bottom-20 right-10 text-primary opacity-20 hidden lg:block"
      >
        <svg width="200" height="100" viewBox="0 0 200 100">
          <path d="M0 50 Q 50 0 100 50 T 200 50" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-tight tracking-tight mb-6">
            Get In Touch
          </h2>
          <p className="text-lg md:text-xl text-white/60 font-medium leading-relaxed max-w-2xl mx-auto">
            I'm always interested in new opportunities and collaborations. Let's build something amazing together.
          </p>
        </motion.div>

        <div className="flex flex-col xl:flex-row gap-16 xl:gap-24 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full xl:w-1/3 space-y-8"
          >
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.4em] text-primary">Direct Contact</h3>
              <div className="flex flex-wrap gap-4">
                {[
                  { label: personalInfo.email, href: `mailto:${personalInfo.email}` },
                  { label: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/\s+/g, '')}` },
                  { label: "LinkedIn", href: personalInfo.linkedin },
                  { label: "GitHub", href: personalInfo.github },
                ].map((item, i) => (
                  <motion.a
                    key={i}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.05 }}
                    className="px-6 py-3 border border-primary/30 rounded-full text-[10px] font-black tracking-widest text-white/80 hover:bg-primary hover:text-black hover:border-primary transition-all uppercase"
                  >
                    {item.label}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full xl:w-2/3 bg-white/[0.03] p-8 md:p-12 rounded-[2.5rem] border border-white/10 backdrop-blur-sm"
          >
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-10">
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.4em] text-primary/60 block ml-1">Full Name</label>
                <input 
                  type="text" 
                  name="user_name"
                  value={formData.user_name}
                  onChange={handleChange}
                  className={`w-full bg-transparent border-b ${errors.user_name ? 'border-red-500' : 'border-white/10'} py-4 text-white focus:outline-none focus:border-primary transition-all font-bold text-lg placeholder:text-white/10`}
                />
                {errors.user_name && <p className="text-red-500 text-[10px] font-bold mt-1 uppercase tracking-wider">{errors.user_name}</p>}
              </div>
              
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.4em] text-primary/60 block ml-1">Email Address</label>
                <input 
                  type="email" 
                  name="user_email"
                  value={formData.user_email}
                  onChange={handleChange}
                  className={`w-full bg-transparent border-b ${errors.user_email ? 'border-red-500' : 'border-white/10'} py-4 text-white focus:outline-none focus:border-primary transition-all font-bold text-lg placeholder:text-white/10`}
                />
                {errors.user_email && <p className="text-red-500 text-[10px] font-bold mt-1 uppercase tracking-wider">{errors.user_email}</p>}
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.4em] text-primary/60 block ml-1">Your Message</label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="3"
                  className={`w-full bg-transparent border-b ${errors.message ? 'border-red-500' : 'border-white/10'} py-4 text-white focus:outline-none focus:border-primary transition-all font-bold text-lg resize-none placeholder:text-white/10`}
                ></textarea>
                {errors.message && <p className="text-red-500 text-[10px] font-bold mt-1 uppercase tracking-wider">{errors.message}</p>}
              </div>

              <div className="relative">
                <AnimatePresence>
                  {submitStatus && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className={`absolute -top-12 left-0 flex items-center gap-2 text-sm font-bold tracking-wider ${submitStatus === 'success' ? 'text-green-500' : 'text-red-500'}`}
                    >
                      {submitStatus === 'success' ? (
                        <>
                          <CheckCircle size={16} />
                          <span>Message sent successfully!</span>
                        </>
                      ) : (
                        <>
                          <AlertCircle size={16} />
                          <span>{errorMessage}</span>
                        </>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="group flex items-center gap-6 text-white/90 hover:text-primary transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="text-xl font-black uppercase tracking-[0.2em]">
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </span>
                  <div className="w-14 h-14 rounded-full border border-primary/40 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-500">
                    {isSubmitting ? (
                      <Loader2 size={22} className="animate-spin text-primary group-hover:text-black" />
                    ) : (
                      <Send size={22} className="group-hover:text-black transition-colors" />
                    )}
                  </div>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
