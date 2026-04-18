import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import img1 from './assets/eko.jpeg'
import img2 from './assets/lagos.jpg'
import img3 from './assets/hotel2.jpg'
import img4 from './assets/hotel3.jpg'
import img5 from './assets/hotel4.jpeg'
import img6 from './assets/hotel5.jpeg'
import { Col, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function  Cardc() {
  return (
    <div>
        <h3 className='ms-5'>Top Hotels</h3>
  <Row>
    <Col>
    <Card style={{ width: '18rem' }} className='mx-auto'>
      <Card.Img variant="top" src={img1} />
    
    <Card.Body>
        <Card.Title>Eko Hotel</Card.Title>
        <h6>Victoria Island</h6>
        <Card.Text>
         
            <p style={{fontSize:'12px'}}>
             <label for="meal">Please select your preferred suite</label>
          <select name="meal" id="meal">
            <option value="fish">Eko Garden Classic: ₦155,000–210,000</option>
            <option value="rice"> Eko Garden Superior: ₦165,000–230,000</option>
            <option value="potato">Atlantic Superior:	₦310,000–325,000</option>
            <option value="egg" selected> Studio Suite	₦350,000–380,000 </option>
            <option value="egg" selected> Club Suite	₦480,000</option>
            <option value="egg" selected>Premium Suite	₦850,000–950,000</option>
            <option value="egg" selected>Diplomatic Suite	₦750,000 (up to ₦1M)</option>
            <option value="egg" selected>Presidential Suite	₦1.5M–2.5M</option>
          </select></p>
        </Card.Text>
       <Button variant="primary" onClick={() => window.location.href='/Buttonc'} style={{color:'white',textDecoration:'none',backgroundColor:'#030359b4'}}> Book Now </Button>
       <button  style={{width:'40%',height:'6.5vh',borderRadius:'0.3rem',border:'none',marginLeft:'5%',marginTop:'5%',backgroundColor:'#030359b4'}}><a href='https://www.google.com/maps/place/Eko+Hotel+And+Suites/@6.4266006,3.4120949,15z/data=!4m13!1m2!2m1!1sEko+hotel!3m9!1s0x103bf5402368b913:0xca22600eeec46d00!5m2!4m1!1i2!8m2!3d6.4266006!4d3.4301193!15sCglFa28gaG90ZWxaCyIJZWtvIGhvdGVskgEFaG90ZWyqAUAQASoNIglla28gaG90ZWwoADIeEAEiGisrc0yQ8gyhEcRDP3UP8_xOotIjG7IRc9rCMg0QAiIJZWtvIGhvdGVs4AEA!16s%2Fg%2F11j_r7npb8?authuser=0&entry=ttu&g_ep=EgoyMDI1MDYxNi4wIKXMDSoASAFQAw%3D%3D' style={{textDecoration:'none',color:'white',textAlign:'center'}}>Location</a></button>
      </Card.Body>
      </Card>
      </Col>


      <Col>
      <Card style={{ width: '18rem' }} className='mx-auto cards'>
      <Card.Img variant="top" src={img2} />
      <Card.Body>
        <Card.Title>Lagos Continental Hotel</Card.Title>
        <h6>Victoris Island</h6>
        <Card.Text>
        <p style={{fontSize:'12px'}}>
              <label for="meal">Please select your preferred suite</label>
          <select name="meal" id="meal">
            <option value="fish">Junior Suite: 105,000</option>
            <option value="rice">Standard suite: 150,000</option>
            <option value="potato">Penthouse suite: 500,000</option>
            <option value="egg" selected> Presidential suite: 750,000</option>
            <option value="egg" selected>Diplomatic suite: 800,000</option>
            <option value="egg" selected> Royal suite: 1.5M</option>
          </select>
        </p>
        </Card.Text>
       <Button variant="primary" onClick={() => window.location.href='/Buttonc'} style={{color:'white',textDecoration:'none',backgroundColor:'#030359b4'}}> Book Now </Button>
       <button  style={{width:'40%',height:'6.5vh',borderRadius:'0.3rem',border:'none',marginLeft:'5%',marginTop:'5%',backgroundColor:'#030359b4'}}><a href='https://www.google.com/maps/place/Lagos+Continental+Hotel/@6.4348537,3.4202076,17z/data=!4m10!3m9!1s0x103bf52c200dc14f:0xbc9bcd9ac12d2630!5m3!1s2025-06-21!4m1!1i2!8m2!3d6.4348484!4d3.4227825!16s%2Fg%2F11cs4j8x1m?authuser=0&entry=ttu&g_ep=EgoyMDI1MDYxNi4wIKXMDSoASAFQAw%3D%3D' style={{textDecoration:'none',color:'white',textAlign:'center'}}>Location</a></button>
      </Card.Body> 
    </Card>
    </Col>
    <Col>
<Card style={{ width: '18rem' }} className='mx-auto cards'>
      <Card.Img variant="top" src={img3} />
      <Card.Body>
        <Card.Title>Ocean Delite Hotel</Card.Title>
        <h6>Ikeja</h6>
        <Card.Text>
        <p style={{fontSize:'12px'}}>
              <label for="meal">Please select your preferred suite</label>
          <select name="meal" id="meal">
            <option value="fish">Regular suite: 100,000</option>
            <option value="rice">Junior Suite: 200,000</option>
            <option value="egg" selected> Presidential suite: 710,000</option>
            <option value="egg" selected>Diplomatic suite: 720,000</option>
            <option value="egg" selected>Couple suite: 790,000</option>
          </select>
        </p>
        </Card.Text>
       <Button variant="primary" onClick={() => window.location.href='/Buttonc'} style={{color:'white',textDecoration:'none',backgroundColor:'#030359b4'}}> Book Now </Button>
       <button  style={{width:'40%',height:'6.5vh',borderRadius:'0.3rem',border:'none',marginLeft:'5%',marginTop:'5%',backgroundColor:'#030359b4'}}><a href='https://www.google.com/maps/place/Ocean+Delite+Hotel/@6.4237471,3.4249662,17z/data=!3m1!4b1!4m10!3m9!1s0x103bf530da444b6d:0x346db60ecfba81cd!5m3!1s2025-06-21!4m1!1i2!8m2!3d6.4237418!4d3.4275411!16s%2Fg%2F1hhk33nqz?authuser=0&entry=ttu&g_ep=EgoyMDI1MDYxNi4wIKXMDSoASAFQAw%3D%3D' style={{textDecoration:'none',color:'white',textAlign:'center'}}>Location</a></button>
      </Card.Body> 
    </Card>

    </Col>
    </Row>

    <h3 className='ms-5'>Average Hotels</h3>
    <Row>
        <Col>
        <Card style={{ width: '18rem' }} className='mx-auto '>
      <Card.Img variant="top" src={img5} style={{height:'33vh'}}/>
      <Card.Body>
        <Card.Title>Star Hotel&Spa</Card.Title>
        <h6>Abulegba</h6>
        <Card.Text>
        <p style={{fontSize:'12px'}}>
            <label for="meal">Please select your preferred suite</label>
          <select name="meal" id="meal">
            <option value="fish">Regular suite: 1,000</option>
            <option value="potato">Standard suite: 2,000</option>
            <option value="egg" selected> Famuly suite: 7,000</option>
            <option value="egg" selected> Couple suite: 7,500</option>
            <option value="egg" selected> Executive suite: 9,000</option>
          </select>
        </p>
        </Card.Text>
        <Button variant="primary" onClick={() => window.location.href='/Buttonc'} style={{color:'white',textDecoration:'none',backgroundColor:'#030359b4'}}> Book Now </Button>
        <button  style={{width:'40%',height:'6.5vh',borderRadius:'0.3rem',border:'none',marginLeft:'5%',marginTop:'5%',backgroundColor:'#030359b4'}}> <a href='http://google.com/maps/place/Stars+Hotel+%26+Spa/@31.6315417,-8.0238208,15z/data=!4m10!3m9!1s0xdafefc98af68a7b:0xe4129e78f1756e41!5m3!1s2025-06-21!4m1!1i2!8m2!3d31.6315248!4d-8.0053667!16s%2Fg%2F11fr1t54pz?authuser=0&entry=ttu&g_ep=EgoyMDI1MDYxNi4wIKXMDSoASAFQAw%3D%3D' style={{textDecoration:'none',color:'white',textAlign:'center'}}>Location</a></button>
      </Card.Body> 
    </Card>
        </Col>
        <Col>
           <Card style={{ width: '18rem' }} className='mx-auto cards'>
      <Card.Img variant="top" src={img4} style={{height:'33vh'}} />
      <Card.Body>
        <Card.Title>Crowns Suite</Card.Title>
        <h6>Apapa</h6>
        <Card.Text>
        <p style={{fontSize:'12px'}}>
             <label for="meal">Please select your preferred suite</label>
          <select name="meal" id="meal">
            <option value="fish">Regular suite: 10,000</option>
            <option value="rice">Junior Suite: 15,000</option>
            <option value="potato">Standard suite: 18,000</option>
            <option value="egg" selected>Couple suite: 20,000</option>
            <option value="egg" selected>Presidential suite: 25,000</option>
            <option value="egg" selected>Executive suite: 30,000</option>
          </select>
        </p>
        </Card.Text>
        <Button variant="primary" onClick={() => window.location.href='/Buttonc'} style={{color:'white',textDecoration:'none',backgroundColor:'#030359b4'}}> Book Now </Button>
        <button  style={{width:'40%',height:'6.5vh',borderRadius:'0.3rem',border:'none',marginLeft:'5%',marginTop:'5%',backgroundColor:'#030359b4'}}><a href='https://www.google.com/maps/place/TOP+Crown+Hotel+and+Suites/@6.7158604,3.3938726,17z/data=!4m10!3m9!1s0x103b95ab00036f61:0x6d99131459ae67bf!5m3!1s2025-06-21!4m1!1i2!8m2!3d6.7158551!4d3.3964475!16s%2Fg%2F11s1pnz65_?authuser=0&entry=ttu&g_ep=EgoyMDI1MDYxNi4wIKXMDSoASAFQAw%3D%3D' style={{textDecoration:'none',color:'white',textAlign:'center'}}> Location</a></button>
      </Card.Body> 
    </Card> 

        </Col>
        <Col>
        <Card style={{ width: '18rem' }} className='mx-auto '>
      <Card.Img variant="top" src={img6} />
      <Card.Body>
        <Card.Title>Light House Hotel</Card.Title>
        <h6>Lekki</h6>
        <Card.Text>
        <p style={{fontSize:'12px'}}>
             <label for="meal">Please select your prefreed suite</label>
          <select name="meal" id="meal">
            <option value="fish">  Junior Suite: 18,000</option>
            <option value="rice">Regular suite: 15,000</option>
            <option value="potato">Standard suite: 20,000</option>
            <option value="egg" selected>One-Bedroom suite: 25,000</option>
             <option value="egg" selected> Couple suite: 29,000</option>

          </select>
        </p>
        </Card.Text>
       <Button variant="primary" onClick={() => window.location.href='/Buttonc'} style={{color:'white',textDecoration:'none',backgroundColor:'#030359b4'}}> Book Now </Button>
       <button style={{width:'40%',height:'6.5vh',borderRadius:'0.3rem',border:'none',marginLeft:'5%',marginTop:'5%',backgroundColor:'#030359b4'}}><a href='https://www.google.com/maps/place/Light+House+Hotel+Lekki+phase+1/@6.5593733,3.1650089,11z/data=!4m17!1m5!2m4!1sLight+hotel!5m2!5m1!1s2025-06-21!3m10!1s0x103bf455f6e88b47:0x269bd9fbce1719e5!5m3!1s2025-06-21!4m1!1i2!8m2!3d6.443296!4d3.4615989!15sCgtMaWdodCBob3RlbJIBBWhvdGVsqgEzEAEyHhABIhq2JTwOia2OWyoyeRe3QW_RmQfDKY8c5xUTxzIPEAIiC2xpZ2h0IGhvdGVs4AEA!16s%2Fg%2F11ph7slvt7?authuser=0&entry=ttu&g_ep=EgoyMDI1MDYxNi4wIKXMDSoASAFQAw%3D%3D' style={{textDecoration:'none',color:'white',textAlign:'center'}}>Location</a></button>
      </Card.Body> 
    </Card>
    </Col>
    </Row>

    </div>
  );
}

export default Cardc;