import React, { useEffect, useState } from "react";

function Suggestion() {
  const [users, setUsers] = useState([]);

  // assume logged-in user
  const currentUser = "naveen123";

  useEffect(() => {
    fetch("http://localhost:3001/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{ width: "300px" }}>
      {/* Logged-in user */}
      <div className="d-flex align-items-center justify-content-between mb-3">
        <div className="d-flex align-items-center gap-2">
          <img
            src={users.find(u => u.username === currentUser)?.profilePic}
            alt=""
            style={{ width: "44px", height: "44px", borderRadius: "50%" }}
          />
          <div>
            <div style={{ fontWeight: "bold", fontSize: "14px" }}>
              {currentUser}
            </div>
            <div style={{ fontSize: "12px", color: "gray" }}>
              Naveen dummy account
            </div>
          </div>
        </div>
        <span style={{ color: "#0095f6", fontSize: "12px", cursor: "pointer" }}>
          Switch
        </span>
      </div>

      {/* Suggested header */}
      <div className="d-flex justify-content-between mb-2">
        <span style={{ color: "gray", fontSize: "14px" }}>
          Suggested for you
        </span>
        <span style={{ fontSize: "12px", cursor: "pointer" }}>
          See All
        </span>
      </div>

      {/* Suggestions list */}
      {users
        .filter(user => user.username !== currentUser)
        .map(user => (
          <div
            key={user.id}
            className="d-flex align-items-center justify-content-between mb-3"
          >
            <div className="d-flex align-items-center gap-2">
              <img
                src={user.profilePic}
                alt=""
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                }}
              />
              <div>
                <div style={{ fontSize: "14px", fontWeight: "bold" }}>
                  {user.username}
                </div>
                <div style={{ fontSize: "12px", color: "gray" }}>
                  Suggested for you
                </div>
              </div>
            </div>

            <span
              style={{
                fontSize: "12px",
                color: "#0095f6",
                cursor: "pointer", 
                fontWeight: "bold",
              }}
            >
              Follow
            </span>
          </div>
        ))}
    </div>
  );
}

export default Suggestion;
