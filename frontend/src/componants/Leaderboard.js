import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Leaderboard = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/leaderboard")
      .then(response => setData(response.data))
      .catch(err => console.error("Error loading leaderboard:", err));
  }, []);

  return (
    <div className="leaderboard">
      <h2>🏆 Top Interns</h2>
      <ol>
        {data.map((user, index) => (
          <li key={index}>
            {user.name} — ₹{user.donations}
          </li>
        ))}
      </ol>
      <Link to="/dashboard">Back to Dashboard</Link>
    </div>
  );
};

export default Leaderboard;
