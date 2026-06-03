import { useState } from 'react';
import './PostForm.css'; // We will style this next

function PostForm({ onAddPost, onClose }) {
  const [author, setAuthor] = useState('');
  const [body, setBody] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents the page from refreshing

    // Validation: Don't submit if fields are empty
    if (!author.trim() || !body.trim()) {
      alert('Please fill out both fields!');
      return;
    }

    // Pass the new post data up to App.jsx
    onAddPost({
      id: Date.now(), // Unique ID for React lists
      author: author,
      body: body
    });

    // Clear the form inputs
    setAuthor('');
    setBody('');
  };

  return (
    <div className="form-overlay">
      <div className="form-container">
        <h2>Create a New Post</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="author">Author Name</label>
            <input 
              type="text" 
              id="author"
              value={author} 
              onChange={(e) => setAuthor(e.target.value)} 
              placeholder="Your name..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="body">Body</label>
            <textarea 
              id="body"
              value={body} 
              onChange={(e) => setBody(e.target.value)} 
              placeholder="Write your post here..."
              rows="4"
            />
          </div>

          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="submit-btn">Submit Post</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PostForm;