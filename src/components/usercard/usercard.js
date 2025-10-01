import React from 'react';
import "./usercard.css";
import IcoMICOn  from "./mic-on.png";
import IcoMICOof from "./mic-off.png"

function UserCard({userName,imgUrl,isMIcon}) {
  return (
    <div className='user-card'>
      <img src={isMIcon ? IcoMICOn : IcoMICOof} alt="mic-on" className='user-ico-mic'/>
      <img src={imgUrl} alt={userName}   
      className='img-s'/>
      <p className='user-header' >{userName}</p>

    </div>
  )
}

export default UserCard;
