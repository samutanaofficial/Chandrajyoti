import { useState, useEffect } from "react";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, onAuthStateChanged, signOut, User } from "firebase/auth";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../lib/firebase";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowLeft, LogOut, Upload } from "lucide-react";

export default function Admin() {
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Upload Form State
  const [category, setCategory] = useState("3d-game-assets");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setIsLoggingIn(true);

    if (email !== "samutanaofficial@gmail.com" || password !== "SamChand#0412") {
      setLoginError("Invalid credentials.");
      setIsLoggingIn(false);
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error: any) {
      // If user doesn't exist, create it (since credentials are hardcoded)
      if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
        try {
          await createUserWithEmailAndPassword(auth, email, password);
        } catch (createError: any) {
          setLoginError(createError.message);
        }
      } else {
        setLoginError(error.message);
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);
    setUploadMessage("");

    try {
      await addDoc(collection(db, "projects"), {
        category,
        title,
        description,
        imageUrl,
        createdAt: serverTimestamp(),
      });
      setUploadMessage("Project uploaded successfully!");
      setTitle("");
      setDescription("");
      setImageUrl("");
    } catch (error: any) {
      setUploadMessage("Error: " + error.message);
    } finally {
      setIsUploading(false);
    }
  };

  if (user && user.email !== "samutanaofficial@gmail.com") {
    return (
      <div className="min-h-screen bg-beige-50 flex items-center justify-center p-6 text-espresso-900">
        <div className="text-center">
          <p className="mb-4">You do not have access to this page.</p>
          <button onClick={handleLogout} className="underline">Sign Out</button>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-beige-50 flex items-center justify-center p-6 font-sans">
        <Link to="/" className="fixed top-6 left-6 inline-flex items-center space-x-2 text-espresso-900 hover:opacity-70">
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm uppercase tracking-widest font-medium">Back</span>
        </Link>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-beige-100 p-8 rounded-sm shadow-sm"
        >
          <h1 className="text-3xl font-serif text-espresso-900 mb-6 text-center">Admin Login</h1>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <input 
                type="email" 
                placeholder="Email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-transparent border-b border-espresso-900/30 py-3 text-espresso-900 focus:outline-none focus:border-espresso-900 transition-colors placeholder:text-espresso-900/50"
              />
            </div>
            <div>
              <input 
                type="password" 
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-transparent border-b border-espresso-900/30 py-3 text-espresso-900 focus:outline-none focus:border-espresso-900 transition-colors placeholder:text-espresso-900/50"
              />
            </div>
            {loginError && <p className="text-red-700 text-sm">{loginError}</p>}
            <button 
              type="submit" 
              disabled={isLoggingIn}
              className="w-full bg-espresso-900 text-beige-50 py-3 uppercase tracking-widest text-sm hover:bg-espresso-800 transition-colors disabled:opacity-70"
            >
              {isLoggingIn ? 'Logging in...' : 'Login'}
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-beige-50 font-sans text-espresso-900 pb-24">
      <nav className="bg-espresso-900 text-beige-50 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-6">
          <Link to="/" className="hover:opacity-70 transition-opacity">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <span className="font-serif text-xl tracking-wide">Admin Dashboard</span>
        </div>
        <button onClick={handleLogout} className="flex items-center space-x-2 text-sm uppercase tracking-widest hover:opacity-70">
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </nav>

      <main className="max-w-3xl mx-auto mt-16 px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-beige-100 p-8 rounded-sm shadow-sm"
        >
          <h2 className="text-3xl font-serif mb-8 flex items-center space-x-3">
            <Upload className="w-6 h-6" />
            <span>Upload New Content</span>
          </h2>
          
          <form onSubmit={handleUpload} className="space-y-6">
            <div className="flex flex-col space-y-2">
              <label className="text-sm uppercase tracking-widest text-espresso-900/70 font-medium">Category</label>
              <select 
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-transparent border-b border-espresso-900/30 py-3 text-espresso-900 focus:outline-none focus:border-espresso-900 transition-colors"
              >
                <option value="3d-game-assets">3D Game Assets</option>
                <option value="character-sculpt">Character Sculpt</option>
                <option value="website">Website</option>
                <option value="textures">Textures</option>
              </select>
            </div>

            <div className="flex flex-col space-y-2">
              <label className="text-sm uppercase tracking-widest text-espresso-900/70 font-medium">Title</label>
              <input 
                type="text" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full bg-transparent border-b border-espresso-900/30 py-3 text-espresso-900 focus:outline-none focus:border-espresso-900 transition-colors placeholder:text-espresso-900/30"
                placeholder="e.g. Cyberpunk Katana"
              />
            </div>

            <div className="flex flex-col space-y-2">
              <label className="text-sm uppercase tracking-widest text-espresso-900/70 font-medium">Image URL</label>
              <input 
                type="url" 
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                required
                className="w-full bg-transparent border-b border-espresso-900/30 py-3 text-espresso-900 focus:outline-none focus:border-espresso-900 transition-colors placeholder:text-espresso-900/30"
                placeholder="https://images.unsplash.com/..."
              />
            </div>

            <div className="flex flex-col space-y-2">
              <label className="text-sm uppercase tracking-widest text-espresso-900/70 font-medium">Description</label>
              <textarea 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                rows={3}
                className="w-full bg-transparent border-b border-espresso-900/30 py-3 text-espresso-900 focus:outline-none focus:border-espresso-900 transition-colors placeholder:text-espresso-900/30 resize-none"
                placeholder="Short description of the project..."
              />
            </div>

            {uploadMessage && (
              <div className={`p-4 text-sm ${uploadMessage.includes('Error') ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                {uploadMessage}
              </div>
            )}

            <button 
              type="submit" 
              disabled={isUploading}
              className="w-full bg-espresso-900 text-beige-50 py-4 uppercase tracking-widest text-sm hover:bg-espresso-800 transition-colors disabled:opacity-70 mt-4"
            >
              {isUploading ? 'Uploading...' : 'Publish Content'}
            </button>
          </form>
        </motion.div>
      </main>
    </div>
  );
}
