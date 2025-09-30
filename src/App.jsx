import React, { useState } from "react";
import styles from "./App.module.css";
import axios from "axios";
import Card from "./components/card";

const App = () => {
  const [githubProfile, setGithubProfile] = useState("");
  const [userObj, setUserObj] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false); // 🔹 new state

  const searchUser = async () => {
    try {
      if (!githubProfile) {
        alert("Please enter a profile name");
        return;
      }

      setLoading(true); // start loading

      const response = await axios.get(`https://api.github.com/users/${githubProfile}`);
      setUserObj(response.data);

      const reposResponse = await axios.get(`https://api.github.com/users/${githubProfile}/repos`);
      setRepos(reposResponse.data);
    } catch (error) {
      console.log("Error", error.message);
    } finally {
      setLoading(false); // stop loading
    }

    setGithubProfile("");
  };

  return (
    <div className={styles.page}>
      <h1 className={styles.heading}>GITHUB PROFILE FINDER</h1>
      <div className={styles.searchSection}>
        <input
          type="text"
          placeholder="Search user..."
          onChange={(e) => setGithubProfile(e.target.value)}
          value={githubProfile}
        />
        <button onClick={searchUser}>Search</button>
      </div>

     
      {loading && <p style={{ color: "white", marginTop: "20px" , fontFamily:"Arial, Helvetica, sans-serif" }}>Loading...</p>}

      {!loading && userObj && <Card title="Profile Info" userObj={userObj} />}
      {!loading && repos.length > 0 && <Card title="Repositories" repos={repos} />}
    </div>
  );
};

export default App;
