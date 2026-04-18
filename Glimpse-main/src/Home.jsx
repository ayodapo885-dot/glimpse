import React from "react";
import Slider from "react-slick";
import './App.css'
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
import img1 from './assets/bathtob.jpg'
import img2 from './assets/room1.jpg'
import img3 from './assets/lobby.jpg'
import img4 from './assets/pool.jpg'
import img5 from './assets/gym.jpg'
import img6 from './assets/spa.jpg'
import img7 from './assets/room2.jpg'
import img8 from './assets/insidepool.jpg'
import img9 from './assets/lobby2.jpg'
import img10 from './assets/pool2.jpg'
import img11 from './assets/relax.jpg'
// import vid1 from './assets/video.mp4'


function Home() {
  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 500,
    cssEase: "linear"
  };
  return (
    <div className="slider-container" style={{marginTop: '15vh'}} >
        <h4 style={{marginLeft: '20px'}} className="animate">
          <span className="a"> A </span> 
          <span className="p">Place </span>
          <span className="wo">Worth </span>
          <span className="see">Seeing</span>
          </h4>
      <Slider {...settings}>
       <div>
        <img src={img1} alt="" style={{borderRadius:'1rem'}} className="slider"/>
       </div>

        <div>
        <img src={img2} alt="" style={{borderRadius:'1rem'}} className="slider"/>
       </div>

        <div>
        <img src={img3} alt="" style={{borderRadius:'1rem'}} className="slider"/>
       </div>

        <div>
          <img src={img4} alt="" style={{borderRadius:'1rem'}} className="sliders"/>
        </div>

        <div>
        <img src={img5} alt="" style={{borderRadius:'1rem'}} className="slider"/>
       </div>

        <div>
        <img src={img6} alt="" style={{ borderRadius:'1rem'}} className="slider"/>
       </div>

        <div>
        <img src={img7} alt="" style={{ borderRadius:'1rem'}} className="slider"/>
       </div>

        <div>
        <img src={img8} alt="" style={{borderRadius:'1rem'}} className="slider"/>
       </div>

        <div>
        <img src={img9} alt="" style={{ borderRadius:'1rem'}} className="slider"/>
       </div>
      </Slider>
      <div className="d-flex" style={{marginTop: '20px',gap:'35px'}}>
       <div className="welcome-card"> 
        <div className="">
            <h5  className="wel-text">Welcome to a Glimpse of Paradise<br></br></h5>
        <p className="wel-bt">Where fun never ends and peace begins.<br></br>
        A place to unwind, laugh, and feel alive.<br></br>
        Wrapped in comfort, surrounded by calm.<br></br>
        Your perfect escape starts right here.</p>
        </div>
        
        <img src={img10} className="wel-imgs"/>
        </div>

        <div className="welcome-card"> 
        <div className="">
            <h5 className="wel-text">Welcome to a space of pure comfort.<br></br></h5>
        <p className="wel-bt">Where every moment brings ease and calm.<br></br>
        Wrapped in warmth, peace, and quiet luxury.<br></br>
        A place to rest, recharge, and feel at home.<br></br></p>
        </div>
        
        <img src={img11} className="wel-img"/>
        </div>
        </div>
        <h2 style={{marginLeft:'10px',marginTop:'20px'}}>
          <span className="a">Places </span>
          <span className="p">you </span>
          <span className="wo">can </span>
          <span className="see">explore </span>
        </h2>

        <div className="d-flex explore">
          <div className="room">
        <div className="cad">
            {/* <h3 className="text">Pool</h3> */}
        </div>
        </div>

        <div className="spa">   
        <div className="cad" style={{paddingLeft:'8px'}}>
            {/* <h3 className="text" style={{paddingLeft:'8px'}}>Spa</h3> */}
            </div>
        </div>


       <div className="gym">     
        <div  className="cad">
            {/* <h3 className="text" style={{paddingLeft:'8px'}}>Gym</h3> */}
        </div>
        </div>
        </div>
         <h2 style={{marginLeft:'20px',marginTop:'20px'}}>
          <span className="a">Top </span>
          <span className="p"> two </span>
          <span className="wo">Hotels </span>
          <span className="see">in </span>
          <span className="agos">Lagos </span>
          
          </h2>
            <div className="d-flex hotels" style={{gap:'40px'}}>
                <div className="eko">

                </div>
                <div className="lagos">

                </div>
            </div>
            <div className="lag">
                    <h5>Eko Hotel</h5>
                    
                    <h5>Lagos Continental Hotel</h5>
                </div>
    </div>
  );
}

export default Home;