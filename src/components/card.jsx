import React from "react";
import styles from "./Card.module.css";

const Card = ({ userObj, repos, title }) => {
  return (
    <div className={styles.cardContainer}>
      <h2 className={styles.cardTitle}>{title}</h2>

      {userObj && (
        <>
          <img src={userObj.avatar_url} alt="avatar" className={styles.img} />
          <div className={styles.info}>
            <h3>{userObj.name}</h3>
            <p>@{userObj.login}</p>
            <p>{userObj.bio || "No Bio Available"}</p>
            <p><strong>Followers:</strong> {userObj.followers}</p>
            <p><strong>Following:</strong> {userObj.following}</p>
            <p><strong>Public Repos:</strong> {userObj.public_repos}</p>

            {/* 🔹 Profile link */}
            <p>
              <a href={userObj.html_url} target="_blank" rel="noreferrer" className={styles.profileLink}>
                View GitHub Profile
              </a>
            </p>
          </div>
        </>
      )}

      {repos && repos.length > 0 && (
        <ul className={styles.repoList}>
          {repos.map((repo) => (
            <li key={repo.id}>
              <a href={repo.html_url} target="_blank" rel="noreferrer">
                {repo.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Card;
