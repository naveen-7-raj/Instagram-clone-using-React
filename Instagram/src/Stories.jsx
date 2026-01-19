import React, { useEffect, useState } from "react";

function Stories() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/users")
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="stories-container">
      {users.slice(0, 6).map(user => (
        <div className="story" key={user.id}>
          <div className="story-ring">
            <img src={user.profilePic} alt={user.username} />
          </div>
          <span className="story-username">{user.username}</span>
        </div>
      ))}
    </div>
  );
}

export default Stories;
