import './PostCard.css';

function PostCard({ author, body }) {
  return (
    <div className="post-card">
      <p className="post-body">"{body}"</p>
      <h4 className="post-author">— {author}</h4>
    </div>
  );
}

export default PostCard;