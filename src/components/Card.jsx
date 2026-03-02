import React from "react";

const Card = () => {
  return (
    <div className="parent">
      <div className="top">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg"
          alt="logo"
        />
        <button>Save</button>
      </div>
      <div className="center">
        <div className="one">
          <h3>Amazon</h3>
          <p>5 days ago</p>
        </div>
        <h1>Senior Backend Developer</h1>
        <div className="two">
          <p>Part-time</p>
          <p>Senior Level</p>
        </div>
      </div>
      <div className="bottom">
        <div>
          <h2>$120/hr</h2>
          <p>Mumbai, India</p>
        </div>
        <button>Apply now</button>
      </div>
    </div>
  );
};

export default Card;
