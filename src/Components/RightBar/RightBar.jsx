import React, { useContext, useState } from "react";
import "./Rightbar.css";
import { dataContext } from "../../Layout";
const RightBar = () => {


  const {user} = useContext(dataContext)
  const {
    avatar_url,
    name,
    login,
    location,
    bio,
    company,
    created_at,
    html_url,
    public_repos,
    public_gists,
    followers,
    following,
  } = user||{};
  return (
    <div className="rightBar-container">
    {user !== null  ?   <div className="profile-card">
        <div className="top-section">
          <img src={avatar_url} alt={avatar_url} />

      <section>
            <h2>{name} : ({login})</h2>
 <p>{bio}</p>
      </section>
         
        </div>
         

         <div className="others"> <p>{company}</p>
          <p>Joined On {new Date(created_at).toLocaleDateString()}</p>
          <p><a href={html_url} target="_blank">GitHub Profile</a></p>

          <p>Public Repositories : {public_repos}</p>
          <p>Public Gists : {public_gists}</p>

          <p>Followers : <span>{followers}   |  Following : {following}</span></p></div>
      </div> : <p className="msg">Choose Profile to View</p>}
    </div>
  );
};

export default RightBar;
