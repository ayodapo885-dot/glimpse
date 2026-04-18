import React from 'react'
import './App.css'


const Buttonc = () => {
  return (
    <div style={{marginTop:'10px',background: "radial-gradient(whitesmoke, #d7d7d7)"}}>
        <div style={{margin:'auto',backgroundColor:'#404093cb',color:'white',height:'110vh',width:'50%',marginTop:'90px',alignItems:'center',paddingLeft:'180px',borderRadius:'1rem'}}>
            <form>
            <h3>Input your information</h3>
            <h6>First Name</h6>
            <input type='text' id='name' placeholder='Enter your First Name' required style={{width:'53%',height:'7vh'}}/><br/><br/>
            <h6>Last Name</h6>
            <input type='text' id='name' placeholder='Enter your Last Name' required style={{width:'53%',height:'7vh'}}/><br/><br/>
            <h6>Email</h6>
             <input type='email' id='name' placeholder='Enter your Email' required style={{width:'53%',height:'7vh'}}/><br/><br/>
            <h6>Amount of visitors</h6>
            <input type='text' id='name' placeholder='Insert number of visitors' required style={{width:'53%',height:'7vh'}}/><br/><br/>
            <h6>Check-In Date</h6>
            <input type='date' id='name'  required style={{width:'53%',height:'7vh'}}/><br/><br/>
            <h6>Check-Out Date</h6>
            <input type='date' id='name'  required style={{width:'53%',height:'7vh'}}/>  <br/><br/>
            <button style={{width:'30%',height:'6vh',border:'none',borderRadius:'0.4rem',marginLeft:'50px',backgroundColor:"#030359b4",color:'white'}} onClick={()=> alert("Booking details confirmation will be sent to your email, Contact: +234 7072287741  to confirm reservation")}>Submit</button>   
            </form>      
        </div>
        
    </div>
  )
}

export default Buttonc