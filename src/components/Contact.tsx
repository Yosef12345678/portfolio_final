import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { Mail, Github, Linkedin, Send, Loader2, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import emailjs from 'emailjs-com';

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const getErrorMessage = (error: unknown) => {
    if (error instanceof Error) return error.message;
    if (typeof error === 'string') return error;
    if (error && typeof error === 'object') {
      const maybeMessage = (error as { text?: unknown; message?: unknown }).message ?? (error as { text?: unknown }).text;
      if (typeof maybeMessage === 'string' && maybeMessage.trim()) return maybeMessage;
      try {
        return JSON.stringify(error);
      } catch {
        return 'Unknown error';
      }
    }
    return 'Unknown error';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setIsSubmitting(true);

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        toast.error('Email setup is missing. Add your EmailJS keys in .env.');
        return;
      }

      const formData = new FormData(formRef.current);
      const templateParams = {
        name: String(formData.get('name') || ''),
        email: String(formData.get('email') || ''),
        subject: String(formData.get('subject') || ''),
        message: String(formData.get('message') || ''),
        from_name: String(formData.get('name') || ''),
        reply_to: String(formData.get('email') || ''),
      };

      await emailjs.send(serviceId, templateId, templateParams, publicKey);
      toast.success('Message sent! Thank you for reaching out.');
      formRef.current.reset();
    } catch (error) {
      console.error('Email Error:', error);
      toast.error(`Failed to send message: ${getErrorMessage(error)}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactMethods = [
    {
      icon: <Mail size={24} />,
      title: 'Email',
      value: 'ybirhanu525@gmail.com',
      href: 'mailto:ybirhanu525@gmail.com',
      color: 'blue',
      bgColor: 'bg-blue-500/10',
      borderColor: 'hover:border-blue-500/50',
    },
    {
      icon: <Github size={24} />,
      title: 'GitHub',
      value: '@Yosef12345678',
      href: 'https://github.com/Yosef12345678',
      color: 'slate',
      bgColor: 'bg-slate-700/30',
      borderColor: 'hover:border-slate-500/50',
    },
    {
      icon: <Linkedin size={24} />,
      title: 'LinkedIn',
      value: 'Yosef Birhanu',
      href: 'https://www.linkedin.com/in/yosef-birhanu-720309389/',
      color: 'blue',
      bgColor: 'bg-blue-700/20',
      borderColor: 'hover:border-blue-700/50',
    },
  ];

  return (
    <section id="contact" className="py-24 bg-slate-800 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/10 via-slate-800 to-slate-800 -z-10" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-3xl" />
      
      {/* Floating particles */}
      <div className="absolute top-1/3 left-1/4 w-2 h-2 bg-blue-400 rounded-full blur-sm animate-pulse" />
      <div className="absolute bottom-1/3 right-1/4 w-2 h-2 bg-blue-500 rounded-full blur-sm animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Get In Touch"
          subtitle="Open to collaborations, opportunities, and thoughtful conversations about engineering and software."
          centered
        />

        <div className="mt-12 grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-8">
              <p className="text-slate-300 text-lg leading-relaxed">
                I'm open to full-stack development, embedded systems, and engineering-focused opportunities. 
                If you want to collaborate or just connect, feel free to reach out.
              </p>

              <div className="space-y-4">
                {contactMethods.map((method, index) => (
                  <motion.a
                    key={index}
                    href={method.href}
                    target={method.href.startsWith('http') ? '_blank' : undefined}
                    rel={method.href.startsWith('http') ? 'noreferrer' : undefined}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    whileHover={{ x: 8, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex items-center gap-5 p-5 bg-slate-900/50 backdrop-blur-sm rounded-xl border border-slate-700/50 ${method.borderColor} transition-all duration-300 group`}
                  >
                    <div className={`w-14 h-14 ${method.bgColor} rounded-xl flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all duration-300 shadow-lg`}>
                      {method.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-white group-hover:text-blue-400 transition-colors">{method.title}</h4>
                      <p className="text-slate-400 text-sm">{method.value}</p>
                    </div>
                    <Send size={16} className="ml-auto text-slate-500 group-hover:text-blue-400 transition-colors opacity-0 group-hover:opacity-100" />
                  </motion.a>
                ))}
              </div>

              {/* Decorative element */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="relative p-6 bg-slate-900/30 rounded-2xl border border-slate-700/30 mt-8"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Sparkles className="text-blue-400" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-2">Let's Build Something Great</h4>
                    <p className="text-slate-400 text-sm">
                      Whether it's a new project, a collaboration, or just a chat about technology - I'd love to hear from you!
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative bg-slate-900/50 backdrop-blur-xl p-8 rounded-3xl border border-slate-700/50 shadow-2xl">
              {/* Glow effect */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-blue-600 rounded-3xl opacity-10 blur-sm" />
              
              <form ref={formRef} onSubmit={handleSubmit} className="relative space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-semibold text-slate-300">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all hover:border-slate-500"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-semibold text-slate-300">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all hover:border-slate-500"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-semibold text-slate-300">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all hover:border-slate-500"
                    placeholder="Inquiry about collaboration"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-semibold text-slate-300">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none hover:border-slate-500"
                    placeholder="Your message here..."
                  />
                </div>
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold hover:from-blue-500 hover:to-blue-600 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 disabled:opacity-70 disabled:cursor-not-allowed relative overflow-hidden group"
                >
                  <span className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                  {isSubmitting ? (
                    <>
                      <Loader2 className="animate-spin" size={18} />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={18} />
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;