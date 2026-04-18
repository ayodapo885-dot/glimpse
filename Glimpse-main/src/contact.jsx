import React from 'react'
import { IoMdCall } from "react-icons/io";
import { IoIosMail } from "react-icons/io";



const contact = () => {
  return (
    <div className='contact'>
      
      <div className='conac'>
        <h1 className='text-center mb-5'>
          <span className='con'>Contact </span>
          <span className='tac'>Us</span>           
          </h1>
        <div className='contact-flex'>
          <div className='texts'>
          <h4>Have questions or need assistance? <br/>Don’t hesitate to get in touch.</h4>
          <p className='tex'>Need help choosing the right hotel? We’re here to make it easy and stress-free. From luxury stays to budget-friendly spots, our team is ready to help you find your perfect place.</p>
         <h5>Information:</h5>
          <h6 className='te'> <IoMdCall /> <strong style={{fontWeight:'bold'}}>Call:</strong> +234 7072287741(Also for chatting)</h6> 
          <h6 className='te'> <IoIosMail /> <strong style={{fontWeight:'bold'}}>Email:</strong> ayodapo885@gmail.com</h6> 
        </div>
        <div className='forms'>
          <h6>First Name</h6>
          <input type='text' placeholder='Enter your first name' className='input'/><br/><br/>
          <h6>Last Name</h6>
          <input type='text' placeholder='Enter your last name' className='input'/><br/><br/>
          <h6>Email</h6>
          <input type='email' placeholder='Enter your email address' className='input'/><br/><br/>
          <h6>Phone Number</h6>
          <input type='text' placeholder='Enter your phone number' className='input'/><br/><br/>
          <h6>Insert Your message</h6>
           <textarea id="story" name="story" cols="30" rows="3" className='input'></textarea><br/><br/>
          <button className='button' onClick={()=> alert("Your feedback has been received. Thanks for helping us make every stay better!")}>Submit</button>

        </div>
        
        </div>
      </div>
    </div>
  )
}

export default contact