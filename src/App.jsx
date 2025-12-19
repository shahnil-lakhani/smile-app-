import { useState, useEffect } from 'react';
import Camera from './components/Camera';
import Feed from './components/Feed';
import { db } from './firebase';
import { collection, addDoc, onSnapshot, query, orderBy, deleteDoc, doc } from 'firebase/firestore';
import './App.css';

function App() {
  const [posts, setPosts] = useState([]);
  const [localUserId, setLocalUserId] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);

  const handleAdminAuth = () => {
    if (isAdmin) {
      setIsAdmin(false);
      alert("Admin Mode Disabled");
      return;
    }
    const pwd = prompt("Enter Admin Password:");
    if (pwd === "smile123") { // Simple hardcoded password
      setIsAdmin(true);
      alert("Admin Mode Enabled! You can now delete any post.");
    }
  };

  // Initialize Identity
  useEffect(() => {
    let storedId = localStorage.getItem('smile_user_id');
    if (!storedId) {
      storedId = 'user_' + Date.now() + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('smile_user_id', storedId);
    }
    setLocalUserId(storedId);
  }, []);

  // Subscribe to Posts
  useEffect(() => {
    // Basic query: All posts ordered by timestamp desc
    const q = query(collection(db, "posts"), orderBy("timestampRaw", "desc"));

    // Real-time listener
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const livePosts = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setPosts(livePosts);
    }, (error) => {
      console.error("Firebase connection error:", error);
      // Fallback or silent fail if no keys
    });

    return () => unsubscribe();
  }, []);

  const handleCapture = async (newPostData) => {
    try {
      // Add formatted post to Firestore
      await addDoc(collection(db, "posts"), {
        image: newPostData.image, // Base64 string
        smileScore: newPostData.smileScore,
        timestamp: new Date().toLocaleString(), // Simple string timestamp for MVP
        timestampRaw: Date.now(), // For sorting
        userId: localUserId
      });
    } catch (e) {
      console.error("Error adding post: ", e);
      alert("Could not post. Check Firebase config.");
    }
  };

  const handleDelete = async (postId) => {
    if (!window.confirm("Delete this smile?")) return;
    try {
      await deleteDoc(doc(db, "posts", postId));
    } catch (e) {
      console.error("Error deleting post: ", e);
    }
  };

  return (
    <>
      <header style={{ marginBottom: '20px', textAlign: 'center' }}>
        <h1
          onClick={handleAdminAuth}
          style={{
            background: 'linear-gradient(to right, var(--primary), var(--accent))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontSize: '2.5rem',
            cursor: 'pointer',
            userSelect: 'none'
          }}>
          Shahnil Lakhani
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>Capture your best smile!</p>
      </header>

      <main>
        <section style={{ marginBottom: '30px' }}>
          <Camera onCapture={handleCapture} />
        </section>

        <section>
          <Feed posts={posts} localUserId={localUserId} onDelete={handleDelete} isAdmin={isAdmin} />
        </section>
      </main>
    </>
  );
}

export default App;
