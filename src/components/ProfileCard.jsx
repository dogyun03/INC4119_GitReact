import React from "react";
import doraImage from "../assets/curby.jpeg";

const ProfileCard = () => {
  return (
    <div className="profile">
      <img src={doraImage} alt="프로필" />
      <div className="profile-info">
        <h3>김도균</h3>
        <p>안녕하세요! 저는 C++을 좋아하는 개발자입니다.</p>
      </div>
    </div>
  );
};

export default ProfileCard; 