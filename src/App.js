import React from 'react';
import UserCard from "./components/usercard/usercard";
import "./App.css";

const USERS=[{
  userName:"Alia Subhedar",
  imgUrl :"https://images.pexels.com/photos/1308881/pexels-photo-1308881.jpeg?cs=srgb&dl=pexels-soldiervip-1308881.jpg&fm=jpg",
  isMIcon:true
},{
   userName:"Snejal Jain", 
   imgUrl:"https://photosmint.com/wp-content/uploads/single-girl-dp-cartoon-love-1.webp",
   isMIcon:true
},{

      userName:"Nia Rathod", 
      imgUrl:"https://photosmint.com/wp-content/uploads/single-girl-dp-cartoon-for-instagram-in-english-2.webp",
      isMIcon:false
  
},{
      userName:"Rakesh Gupta", 
      imgUrl:"https://cdn.pixabay.com/photo/2023/01/16/09/49/boy-phone-conversation-pic-blazer-7722030_640.jpg",
      isMIcon:true
},{
      userName:"Surbhi Sehegal",
      imgUrl :"https://static.vecteezy.com/system/resources/thumbnails/003/358/423/small_2x/young-asian-lady-with-positive-expression-on-blue-background-photo.jpg",
      isMIcon:false

},{
      userName:"Nimisha Oberoi",
      imgUrl:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBHP96Gp9i654kh71prsy6OXZDXggmip65vw&s",
      isMIcon:true

},{
  
       
      userName:"Achal Divedi",
      imgUrl:"https://plus.unsplash.com/premium_photo-1688522732312-176d19f60af2?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8c2luZ2xlJTIwZ2lybHxlbnwwfHwwfHx8MA%3D%3D",
      isMIcon:false
},{
      
      userName:"Achal Divedi",
      imgUrl :"https://plus.unsplash.com/premium_photo-1688522732312-176d19f60af2?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8c2luZ2xlJTIwZ2lybHxlbnwwfHwwfHx8MA%3D%3D",
      isMIcon:false
},{
    userName:"Achal Divedi", 
      imgUrl:"https://plus.unsplash.com/premium_photo-1688522732312-176d19f60af2?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8c2luZ2xlJTIwZ2lybHxlbnwwfHwwfHx8MA%3D%3D",
      isMIcon:false
}]
function App(){
  return(
    <>
    <div>
      <h1>Users</h1>
      <div className='user-card-container'>
        {
        USERS.map((users)=>{
          return <UserCard userName={users.userName} imgUrl={users.imgUrl}
          isMIcon={users.isMIcon}/>
        })
        }
      </div>    
    </div>
    </>
  )
}

export default App;


// import React from 'react';
// import "./App.css";
// import { WEBSITE_NAME,PARAWRITTEN,BUTTON_1,BUTTON_2,BUTTONSTYLE } from './config';

// function App() {
//   return (
//     <div>
//       <h1 style={{fontSize:"bold",textAlign:"center"}}>{ WEBSITE_NAME }</h1>
//       <p style={{fontSize:"30px"}}>{PARAWRITTEN}
//       </p>
//       <img src="https://thumbs.dreamstime.com/b/colorful-indian-sweets-plate-assorted-vibrant-colors-including-pink-orange-hues-363530951.jpg" alt="sweet img" style={{display:"block",marginLeft:"auto",marginRight:"auto"}}/>
//       <div class="btn-item">
//         <button class="button" style={BUTTONSTYLE}>{BUTTON_1}</button>
//         <button class="button">{BUTTON_2}</button>
//       </div>
//     </div>
//   )
// }

// export default App;

