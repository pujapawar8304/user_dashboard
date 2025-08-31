import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const [intern, setIntern] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/intern")
      .then(response => setIntern(response.data))
      .catch(err => console.error("Error fetching intern data:", err));
  }, []);

  return (
    <div className="dashboard">
      <h1>Intern Dashboard</h1>
      {intern && (
        <>
          <p><strong>Name:</strong> {intern.name}</p>
          <p><strong>Referral Code:</strong> {intern.referralCode}</p>
          <p><strong>Total Donations:</strong> ₹{intern.donations}</p>

          <h3>🎯 Rewards Unlocked</h3>
          <ul>
            <li>✅ Completion Certificate</li>
            <li>🎉 Webinar Access</li>
            <li>🏅 Top Contributor Badge</li>
          </ul>
        </>
      )}
      <Link to="/leaderboard">View Leaderboard</Link>
    </div>
  );
};

export default Dashboard;
