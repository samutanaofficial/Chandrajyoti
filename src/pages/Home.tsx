import { motion } from "motion/react";
import { ArrowRight, Mail, Send } from "lucide-react";
import React, { useState } from "react";
import { Link } from "react-router-dom";

const categories = [
  {
    id: "3d-game-assets",
    name: "3D Game Assets",
    description: "Props, Weapons, and Environments",
    image: "https://images.unsplash.com/photo-1610484976722-1d54bd8b7ec6?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "character-sculpt",
    name: "Character Sculpt",
    description: "Organic Models and Armor Sets",
    image: "https://images.unsplash.com/photo-1533038590840-1cde6e668a91?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "website",
    name: "Website",
    description: "Modern Web Interfaces and Experiences",
    image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "textures",
    name: "Textures",
    description: "Procedural and Hand-painted Materials",
    image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function Home() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      setFormState({ name: "", email: "", message: "" });
      alert("Message sent successfully!");
    }, 1000);
  };

  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 mix-blend-difference text-beige-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-xl font-serif font-medium tracking-wide cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            CG.
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            className="flex space-x-8 text-sm uppercase tracking-widest"
          >
            <button onClick={() => handleScroll('work')} className="hover:opacity-70 transition-opacity">Work</button>
            <button onClick={() => handleScroll('contact')} className="hover:opacity-70 transition-opacity">Contact</button>
            <Link to="/admin" className="hover:opacity-70 transition-opacity">Admin</Link>
          </motion.div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center px-6 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif text-espresso-900 leading-tight tracking-tight mb-6"
          >
            Chandrajyoti Giri
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="text-lg md:text-xl text-espresso-800 font-light max-w-2xl mx-auto mb-10 tracking-wide"
          >
            Bridging aesthetics and function through IT services, web development, and immersive 3D design.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          >
            <button 
              onClick={() => handleScroll('work')}
              className="group inline-flex items-center space-x-3 text-sm uppercase tracking-widest border-b border-espresso-900 pb-2 hover:text-espresso-800 hover:border-espresso-800 transition-colors"
            >
              <span>View My Work</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
        
        {/* Subtle background decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-beige-200/50 rounded-full blur-[120px] -z-10 pointer-events-none" />
      </section>

      {/* Categories (Previous Works) */}
      <section id="work" className="py-24 px-6 bg-beige-50">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="mb-16 md:mb-24"
          >
            <h2 className="text-4xl md:text-5xl font-serif text-espresso-900 mb-4">Previous Works</h2>
            <div className="w-16 h-[1px] bg-espresso-900" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {categories.map((category, index) => (
              <Link to={`/category/${category.id}`} key={category.id}>
                <motion.div 
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="group relative aspect-[4/3] md:aspect-[3/4] overflow-hidden bg-beige-200 cursor-pointer"
                >
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-1000 ease-[0.16,1,0.3,1] group-hover:scale-105"
                    loading="lazy"
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-espresso-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out flex flex-col justify-end p-8 md:p-12">
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out"
                    >
                      <h3 className="text-2xl font-serif text-beige-50 mb-2">{category.name}</h3>
                      <p className="text-beige-200 font-light text-sm tracking-wide">{category.description}</p>
                    </motion.div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 min-h-[80vh] flex items-center bg-beige-100">
        <div className="max-w-4xl mx-auto w-full grid md:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif text-espresso-900 mb-6">Get in Touch</h2>
            <p className="text-espresso-800 font-light mb-8 max-w-sm">
              Whether you're looking for web development, 3D design, or full-scale IT solutions, I'd love to hear about your next project.
            </p>
            <div className="flex items-center space-x-3 text-espresso-900">
              <Mail className="w-5 h-5" />
              <a href="mailto:workforchandragiri04@gmail.com" className="hover:underline underline-offset-4 decoration-1">
                workforchandragiri04@gmail.com
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="relative group">
                <input 
                  type="text" 
                  id="name"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState(prev => ({ ...prev, name: e.target.value }))}
                  className="block w-full bg-transparent border-0 border-b border-espresso-900/30 py-3 text-espresso-900 focus:ring-0 focus:border-espresso-900 transition-colors peer placeholder-transparent"
                  placeholder="Name"
                />
                <label 
                  htmlFor="name" 
                  className="absolute left-0 -top-3.5 text-sm text-espresso-900/60 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-espresso-900/60 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-espresso-900"
                >
                  Name
                </label>
              </div>

              <div className="relative group">
                <input 
                  type="email" 
                  id="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState(prev => ({ ...prev, email: e.target.value }))}
                  className="block w-full bg-transparent border-0 border-b border-espresso-900/30 py-3 text-espresso-900 focus:ring-0 focus:border-espresso-900 transition-colors peer placeholder-transparent"
                  placeholder="Email"
                />
                <label 
                  htmlFor="email" 
                  className="absolute left-0 -top-3.5 text-sm text-espresso-900/60 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-espresso-900/60 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-espresso-900"
                >
                  Email Address
                </label>
              </div>

              <div className="relative group">
                <textarea 
                  id="message"
                  required
                  rows={4}
                  value={formState.message}
                  onChange={(e) => setFormState(prev => ({ ...prev, message: e.target.value }))}
                  className="block w-full bg-transparent border-0 border-b border-espresso-900/30 py-3 text-espresso-900 focus:ring-0 focus:border-espresso-900 transition-colors peer placeholder-transparent resize-none"
                  placeholder="Message"
                />
                <label 
                  htmlFor="message" 
                  className="absolute left-0 -top-3.5 text-sm text-espresso-900/60 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-espresso-900/60 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-espresso-900"
                >
                  Message
                </label>
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-espresso-900 text-beige-50 py-4 px-8 flex items-center justify-center space-x-2 hover:bg-espresso-800 transition-colors disabled:opacity-70 disabled:cursor-not-allowed group"
              >
                <span className="uppercase tracking-widest text-sm">{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                {!isSubmitting && <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-espresso-900 text-beige-300 text-center text-sm font-light tracking-wide">
        <p>&copy; {new Date().getFullYear()} Chandrajyoti Giri. All rights reserved.</p>
      </footer>
    </div>
  );
}
