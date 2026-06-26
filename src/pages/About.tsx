import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../lib/firebase";

export default function About() {
  const [aboutData, setAboutData] = useState({
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&auto=format&fit=crop",
    bio: "I am Chandrajyoti Giri. I specialize in IT services, web development, and 3D design, bridging the gap between aesthetics and function.",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const docRef = doc(db, "site_config", "about");
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setAboutData(docSnap.data() as any);
        }
      } catch (error) {
        console.error("Error fetching about data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAbout();
  }, []);

  return (
    <div className="min-h-screen bg-beige-100 font-sans text-espresso-900">
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 mix-blend-difference text-beige-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link to="/" className="text-xl font-serif font-medium tracking-wide">CG</Link>
          <div className="flex space-x-8 text-sm uppercase tracking-widest">
            <Link to="/" className="hover:opacity-70 transition-opacity">Work</Link>
            <Link to="/" className="hover:opacity-70 transition-opacity">Contact</Link>
          </div>
        </div>
      </nav>

      <section className="pt-32 pb-24 px-6 min-h-screen flex items-center">
        <div className="max-w-5xl mx-auto w-full grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="aspect-[3/4] overflow-hidden bg-beige-200">
              {loading ? (
                <div className="w-full h-full flex items-center justify-center">Loading...</div>
              ) : (
                <img 
                  src={aboutData.imageUrl} 
                  alt="Chandrajyoti Giri" 
                  className="w-full h-full object-cover"
                />
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-5xl md:text-6xl font-serif mb-8">About Me</h1>
            <div className="text-espresso-800 font-light leading-relaxed space-y-4 whitespace-pre-wrap">
              <p>{aboutData.bio}</p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
