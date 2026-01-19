import React, { useEffect, useState } from "react";

function Posts() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/users")
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="posts-container">
      {users.map(user =>
        user.posts.map(post => (
          <div className="post" key={post.id}>
            
            {/* Header */}
            <div className="post-header">
              <img src={user.profilePic} alt={user.username} />
              <strong>{user.username}</strong>
            </div>

            {/* Image */}
            <img src={post.image} alt="post" className="post-image" />

            {/* Actions */}
            <div className="post-actions">
              <i className="bi bi-heart"></i>
              <i className="bi bi-chat"></i>
              <i className="bi bi-send"></i>
            </div>

            {/* Caption */}
            <div className="post-caption">
              <strong>{user.username}</strong> {post.caption}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Posts;
