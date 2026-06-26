import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../lib/firebase";

interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
}

const CATEGORY_NAMES: Record<string, string> = {
  "3d-game-assets": "3D Game Assets",
  "character-sculpt": "Character Sculpt",
  "website": "Website",
  "textures": "Textures",
};

export default function Category() {
  const { categoryId } = useParams();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      if (!categoryId) return;
      try {
        const q = query(
          collection(db, "projects"),
          where("category", "==", categoryId)
        );
        const querySnapshot = await getDocs(q);
        const fetchedProjects: Project[] = [];
        querySnapshot.forEach((doc) => {
          fetchedProjects.push({ id: doc.id, ...doc.data() } as Project);
        });
        setProjects(fetchedProjects);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [categoryId]);

  const categoryName = CATEGORY_NAMES[categoryId || ""] || "Category";

  return (
    <div className="min-h-screen bg-beige-50 font-sans">
      {/* Simple Nav */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 mix-blend-difference text-beige-50">
        <div className="max-w-7xl mx-auto flex items-center">
          <Link to="/" className="inline-flex items-center space-x-2 hover:opacity-70 transition-opacity">
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm uppercase tracking-widest font-medium">Back</span>
          </Link>
        </div>
      </nav>

      <section className="pt-32 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16 md:mb-24"
          >
            <h1 className="text-5xl md:text-6xl font-serif text-espresso-900 mb-4">{categoryName}</h1>
            <div className="w-16 h-[1px] bg-espresso-900" />
          </motion.div>

          {loading ? (
            <div className="text-espresso-800 text-lg">Loading projects...</div>
          ) : projects.length === 0 ? (
            <div className="text-espresso-800 text-lg font-light">
              No projects found in this category yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <motion.div 
                  key={project.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="group flex flex-col bg-beige-100 rounded-sm overflow-hidden"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-beige-200">
                    <img 
                      src={project.imageUrl} 
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-serif text-espresso-900 mb-2">{project.title}</h3>
                    <p className="text-espresso-800 font-light text-sm">{project.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
