import { useState } from 'react';
import Header from './components/Header';
import PostForm from './components/PostForm';
import PostCard from './components/PostCard';
import './App.css'; // Standard container styling

function App() {
  // 1. State to store list of posts (starts with 2 default sample posts)
  const [posts, setPosts] = useState([
    { id: 1, author: 'Alex', body: 'React is incredibly powerful once you grasp hooks!' },
    { id: 2, author: 'Sarah', body: 'Vite makes development setup so fast.' }
  ]);

  // 2. State to toggle visibility of the form modal
  const [showForm, setShowForm] = useState(false);

  // Helper function to append a new post to our state array
  const handleAddPost = (newPost) => {
    setPosts([newPost, ...posts]); // adds new post to the top of the list
    setShowForm(false); // automatically closes the form after submission
  };

  return (
    <div className="app-layout">
      {/* Pass down the state setter to the header button */}
      <Header onNewPostClick={() => setShowForm(true)} />

      {/* Conditionally render the form only when showForm is true */}
      {showForm && (
        <PostForm 
          onAddPost={handleAddPost} 
          onClose={() => setShowForm(false)} 
        />
      )}

      {/* Main Home Content displaying cards */}
      <main className="main-content">
        <h2>Home Feed</h2>
        
        {posts.length === 0 ? (
          <p>No posts yet. Click "New Post" to create one!</p>
        ) : (
          <div className="posts-grid">
            {posts.map((post) => (
              <PostCard 
                key={post.id} 
                author={post.author} 
                body={post.body} 
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;