import React from 'react'
import { IoMdCall } from "react-icons/io";
import { IoIosMail } from "react-icons/io";
import { CiLocationOn } from "react-icons/ci";



const footer = () => {
  return (
    <div className='foote'>
      <div> 
        <div>
            <div  className='list-unstyled d-flex justify-content-evenly text-center footers'>
                <div>
                 <h4>Top Destination</h4>
            <ul style={{listStyleType:'none',color:'white'}}>
                <li>Ikoyi</li>
                <li>Ikeja</li>
                <li>Victoria Island</li>
                <li>Abulegba</li>
                <li>Agege</li>
                <li>Iyanaipaja</li>
            </ul>   
                </div>
                <div>
                    <h4>Legal Info</h4>
            <ul style={{listStyleType:'none',color:'white'}}>
                <li>Health Policy</li>
                <li>Privacy Policy</li>
                <li>Cancellation Policy</li>
            </ul>
                </div>
                <div>
                    <ul style={{listStyleType:'none',color:'white'}}>
                <h4>Contact Information</h4>
                <li className='me-4'><CiLocationOn /> Address: Lagos, Nigeria</li>
                <li><IoMdCall /> Phone: +234 7072287741</li>
                <li><IoIosMail /> Email: dapoayo885@gmail.com</li>
            </ul>
                </div>
            
            </div>
           
        </div>
    </div>
     <p  className='copyright'>© 2026 Glimpse of Paradise. All rights reserved. | Privacy Policy</p>
    </div>
  )
}

export default footer