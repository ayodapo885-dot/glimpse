import React from 'react'
import Carouselc from './Carousel'
import img1 from './assets/room6.jpg'
import img2 from './assets/lobby.jpg'


const About = () => {
  return (
    <div className='background'>
     <Carouselc/>
     
     <div className='d-flex align-items-center my-5 abt-it' style={{marginTop:'0px',marginLeft:'5px', gap:"10%"}}>
      <p className='abt-t' >
      <strong>Glimpse of Paradise</strong>  is your go-to platform for booking hotels in Lagos, Nigeria—whether you're planning a business trip, vacation, or weekend escape. It offers a wide selection of hotels, from luxury stays to budget lodges, across key areas like Victoria Island, Lekki, Ikeja, and Surulere. <br /> The site makes it easy to browse, compare, and reserve rooms with real-time availability, detailed descriptions, clear photos, and verified customer reviews. Security and transparency are prioritized, and 24/7 support is available. With smart filters and constantly updated listings, it's designed to help you quickly find a hotel that fits your needs while discovering hidden gems around Lagos. A smooth and personalized booking experience—from start to finish

</p>
        <img src={img2} alt="" className='abt-img'/>
     </div>
     
 <div className="d-flex abt-vt" 
 style={{marginTop: '20px',marginLeft:'20%',gap:'35px'}}>
            <div className="abt-v">
                <h5 style={{marginLeft: '5px',color: 'white'}}>Our Vision<br></br></h5>
            <p style={{marginLeft: '5px', fontSize:'13px', color: 'white'}}>Creating a future where every traveler to Lagos can discover the perfect place to stay  effortlessly, confidently, and with complete peace of mind — while empowering local hotels to thrive through fair, accessible, and innovative booking solutions.</p>
            </div>
            
          
            <div className="abt-v">
                <h5 style={{marginLeft: '5px', color: 'white'}}>Our Mission<br></br></h5>
            <p style={{marginLeft: '5px', fontSize:'13px', color: 'white'}}>We connect travelers with the best places to stay, while also supporting local hotels and accommodations. No hidden charges, no confusion — just fast, easy, and reliable hotel booking made for you. </p>
            </div>
            </div>
    </div>
  )
}

export default About