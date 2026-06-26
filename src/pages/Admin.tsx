import React, { useState, useEffect, useRef } from "react";
import { collection, addDoc, serverTimestamp, doc, setDoc, getDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "../lib/firebase";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowLeft, LogOut, Upload, Image as ImageIcon, UserCircle } from "lucide-react";

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [activeTab, setActiveTab] = useState("upload"); // upload, categories, about

  // Upload Form State
  const [category, setCategory] = useState("3d-game-assets");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState("");

  // Categories Form State
  const [catImages, setCatImages] = useState({
    "3d-game-assets": "",
    "character-sculpt": "",
    "website": "",
    "textures": ""
  });
  const [isSavingCat, setIsSavingCat] = useState(false);
  const [catMessage, setCatMessage] = useState("");

  // About Form State
  const [aboutImageUrl, setAboutImageUrl] = useState("");
  const [aboutBio, setAboutBio] = useState("");
  const [isSavingAbout, setIsSavingAbout] = useState(false);
  const [aboutMessage, setAboutMessage] = useState("");

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, setter: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        const maxWidth = 1200; // Resize to max 1200px width

        if (width > maxWidth) {
          height = (maxWidth / width) * height;
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);
        
        // Compress to WebP with 0.8 quality
        const resizedBase64 = canvas.toDataURL('image/webp', 0.8);
        setter(resizedBase64);
      };
      if (event.target?.result) {
        img.src = event.target.result as string;
      }
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    if (!isAuthenticated) return;
    const fetchSiteConfig = async () => {
      try {
        const catDoc = await getDoc(doc(db, "site_config", "categories"));
        if (catDoc.exists()) {
          setCatImages(prev => ({ ...prev, ...catDoc.data() }));
        }
        const aboutDoc = await getDoc(doc(db, "site_config", "about"));
        if (aboutDoc.exists()) {
          setAboutImageUrl(aboutDoc.data().imageUrl || "");
          setAboutBio(aboutDoc.data().bio || "");
        }
      } catch (err) {
        console.error("Failed to load config:", err);
      }
    };
    fetchSiteConfig();
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === "samutanaofficial@gmail.com" && password === "SamChand#0412") {
      setIsAuthenticated(true);
      setLoginError("");
    } else {
      setLoginError("Invalid credentials.");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setEmail("");
    setPassword("");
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

  const handleSaveCategories = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingCat(true);
    setCatMessage("");
    try {
      await setDoc(doc(db, "site_config", "categories"), catImages, { merge: true });
      setCatMessage("Category images saved successfully!");
    } catch (error: any) {
      setCatMessage("Error: " + error.message);
    } finally {
      setIsSavingCat(false);
    }
  };

  const handleSaveAbout = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingAbout(true);
    setAboutMessage("");
    try {
      await setDoc(doc(db, "site_config", "about"), {
        imageUrl: aboutImageUrl,
        bio: aboutBio,
      });
      setAboutMessage("About info saved successfully!");
    } catch (error: any) {
      setAboutMessage("Error: " + error.message);
    } finally {
      setIsSavingAbout(false);
    }
  };

  if (!isAuthenticated) {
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
              className="w-full bg-espresso-900 text-beige-50 py-3 uppercase tracking-widest text-sm hover:bg-espresso-800 transition-colors disabled:opacity-70"
            >
              Login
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

      <div className="max-w-4xl mx-auto mt-12 px-6">
        <div className="flex space-x-4 border-b border-espresso-900/20 mb-8 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('upload')}
            className={`flex items-center space-x-2 pb-3 px-2 border-b-2 transition-colors whitespace-nowrap ${activeTab === 'upload' ? 'border-espresso-900 text-espresso-900' : 'border-transparent text-espresso-900/60 hover:text-espresso-900'}`}
          >
            <Upload className="w-4 h-4" />
            <span className="text-sm uppercase tracking-widest">Upload Content</span>
          </button>
          <button 
            onClick={() => setActiveTab('categories')}
            className={`flex items-center space-x-2 pb-3 px-2 border-b-2 transition-colors whitespace-nowrap ${activeTab === 'categories' ? 'border-espresso-900 text-espresso-900' : 'border-transparent text-espresso-900/60 hover:text-espresso-900'}`}
          >
            <ImageIcon className="w-4 h-4" />
            <span className="text-sm uppercase tracking-widest">Manage Categories</span>
          </button>
          <button 
            onClick={() => setActiveTab('about')}
            className={`flex items-center space-x-2 pb-3 px-2 border-b-2 transition-colors whitespace-nowrap ${activeTab === 'about' ? 'border-espresso-900 text-espresso-900' : 'border-transparent text-espresso-900/60 hover:text-espresso-900'}`}
          >
            <UserCircle className="w-4 h-4" />
            <span className="text-sm uppercase tracking-widest">About Me</span>
          </button>
        </div>

        <motion.div 
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-beige-100 p-8 rounded-sm shadow-sm"
        >
          {activeTab === 'upload' && (
            <>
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
                  <label className="text-sm uppercase tracking-widest text-espresso-900/70 font-medium">Image</label>
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, setImageUrl)}
                    className="w-full bg-transparent border-b border-espresso-900/30 py-3 text-espresso-900 focus:outline-none focus:border-espresso-900 transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-sm file:border-0 file:text-sm file:font-semibold file:bg-espresso-900 file:text-beige-50 hover:file:bg-espresso-800"
                  />
                  {imageUrl && (
                    <img src={imageUrl} alt="Preview" className="w-32 h-32 object-cover mt-2 rounded-sm" />
                  )}
                  <input 
                    type="text" 
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    required
                    className="w-full bg-transparent border-b border-espresso-900/30 py-3 text-espresso-900 focus:outline-none focus:border-espresso-900 transition-colors placeholder:text-espresso-900/30 mt-2"
                    placeholder="Or enter image URL... (https://images.unsplash.com/...)"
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
            </>
          )}

          {activeTab === 'categories' && (
            <>
              <h2 className="text-3xl font-serif mb-8 flex items-center space-x-3">
                <ImageIcon className="w-6 h-6" />
                <span>Update Category Images</span>
              </h2>
              <form onSubmit={handleSaveCategories} className="space-y-6">
                <div className="flex flex-col space-y-2">
                  <label className="text-sm uppercase tracking-widest text-espresso-900/70 font-medium">3D Game Assets Image</label>
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, (url) => setCatImages(prev => ({ ...prev, "3d-game-assets": url })))}
                    className="w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-sm file:border-0 file:bg-espresso-900 file:text-beige-50"
                  />
                  <input 
                    type="text" 
                    value={catImages["3d-game-assets"]}
                    onChange={(e) => setCatImages(prev => ({ ...prev, "3d-game-assets": e.target.value }))}
                    placeholder="Or enter URL"
                    className="w-full bg-transparent border-b border-espresso-900/30 py-3 text-espresso-900 focus:outline-none focus:border-espresso-900 transition-colors"
                  />
                  {catImages["3d-game-assets"] && <img src={catImages["3d-game-assets"]} alt="Preview" className="w-16 h-16 object-cover rounded-sm mt-2" />}
                </div>
                <div className="flex flex-col space-y-2">
                  <label className="text-sm uppercase tracking-widest text-espresso-900/70 font-medium">Character Sculpt Image</label>
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, (url) => setCatImages(prev => ({ ...prev, "character-sculpt": url })))}
                    className="w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-sm file:border-0 file:bg-espresso-900 file:text-beige-50"
                  />
                  <input 
                    type="text" 
                    value={catImages["character-sculpt"]}
                    onChange={(e) => setCatImages(prev => ({ ...prev, "character-sculpt": e.target.value }))}
                    placeholder="Or enter URL"
                    className="w-full bg-transparent border-b border-espresso-900/30 py-3 text-espresso-900 focus:outline-none focus:border-espresso-900 transition-colors"
                  />
                  {catImages["character-sculpt"] && <img src={catImages["character-sculpt"]} alt="Preview" className="w-16 h-16 object-cover rounded-sm mt-2" />}
                </div>
                <div className="flex flex-col space-y-2">
                  <label className="text-sm uppercase tracking-widest text-espresso-900/70 font-medium">Website Image</label>
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, (url) => setCatImages(prev => ({ ...prev, "website": url })))}
                    className="w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-sm file:border-0 file:bg-espresso-900 file:text-beige-50"
                  />
                  <input 
                    type="text" 
                    value={catImages["website"]}
                    onChange={(e) => setCatImages(prev => ({ ...prev, "website": e.target.value }))}
                    placeholder="Or enter URL"
                    className="w-full bg-transparent border-b border-espresso-900/30 py-3 text-espresso-900 focus:outline-none focus:border-espresso-900 transition-colors"
                  />
                  {catImages["website"] && <img src={catImages["website"]} alt="Preview" className="w-16 h-16 object-cover rounded-sm mt-2" />}
                </div>
                <div className="flex flex-col space-y-2">
                  <label className="text-sm uppercase tracking-widest text-espresso-900/70 font-medium">Textures Image</label>
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, (url) => setCatImages(prev => ({ ...prev, "textures": url })))}
                    className="w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-sm file:border-0 file:bg-espresso-900 file:text-beige-50"
                  />
                  <input 
                    type="text" 
                    value={catImages["textures"]}
                    onChange={(e) => setCatImages(prev => ({ ...prev, "textures": e.target.value }))}
                    placeholder="Or enter URL"
                    className="w-full bg-transparent border-b border-espresso-900/30 py-3 text-espresso-900 focus:outline-none focus:border-espresso-900 transition-colors"
                  />
                  {catImages["textures"] && <img src={catImages["textures"]} alt="Preview" className="w-16 h-16 object-cover rounded-sm mt-2" />}
                </div>

                {catMessage && (
                  <div className={`p-4 text-sm ${catMessage.includes('Error') ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                    {catMessage}
                  </div>
                )}
                
                <button 
                  type="submit" 
                  disabled={isSavingCat}
                  className="w-full bg-espresso-900 text-beige-50 py-4 uppercase tracking-widest text-sm hover:bg-espresso-800 transition-colors disabled:opacity-70 mt-4"
                >
                  {isSavingCat ? 'Saving...' : 'Save Category Images'}
                </button>
              </form>
            </>
          )}

          {activeTab === 'about' && (
            <>
              <h2 className="text-3xl font-serif mb-8 flex items-center space-x-3">
                <UserCircle className="w-6 h-6" />
                <span>Update About Me</span>
              </h2>
              <form onSubmit={handleSaveAbout} className="space-y-6">
                <div className="flex flex-col space-y-2">
                  <label className="text-sm uppercase tracking-widest text-espresso-900/70 font-medium">Profile Image</label>
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, setAboutImageUrl)}
                    className="w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-sm file:border-0 file:bg-espresso-900 file:text-beige-50"
                  />
                  <input 
                    type="text" 
                    value={aboutImageUrl}
                    onChange={(e) => setAboutImageUrl(e.target.value)}
                    required
                    placeholder="Or enter image URL"
                    className="w-full bg-transparent border-b border-espresso-900/30 py-3 text-espresso-900 focus:outline-none focus:border-espresso-900 transition-colors"
                  />
                  {aboutImageUrl && <img src={aboutImageUrl} alt="Preview" className="w-24 h-24 object-cover rounded-sm mt-2" />}
                </div>
                <div className="flex flex-col space-y-2">
                  <label className="text-sm uppercase tracking-widest text-espresso-900/70 font-medium">Bio Text</label>
                  <textarea 
                    value={aboutBio}
                    onChange={(e) => setAboutBio(e.target.value)}
                    required
                    rows={6}
                    className="w-full bg-transparent border-b border-espresso-900/30 py-3 text-espresso-900 focus:outline-none focus:border-espresso-900 transition-colors resize-none"
                  />
                </div>

                {aboutMessage && (
                  <div className={`p-4 text-sm ${aboutMessage.includes('Error') ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                    {aboutMessage}
                  </div>
                )}
                
                <button 
                  type="submit" 
                  disabled={isSavingAbout}
                  className="w-full bg-espresso-900 text-beige-50 py-4 uppercase tracking-widest text-sm hover:bg-espresso-800 transition-colors disabled:opacity-70 mt-4"
                >
                  {isSavingAbout ? 'Saving...' : 'Save About Info'}
                </button>
              </form>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}
