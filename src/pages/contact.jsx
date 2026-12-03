
import '../App.css'

import Navbar from '../components/navbar.jsx'
import Footer from '../components/footer.jsx'


     function Contact(){
        return(
        <div>
            <Navbar/>
            
            <div className="contact">

            <h1>Contact Us</h1>
            <p className="para">
                Have questions? We'd love to hear from you.Send us a message and we will respond  as soon as possible.
            </p>

            <div className="contact-form">

                <form>
                    <h2>Name</h2>
                    <input type="text" placeholder="Enter your Name" />
                    <h2>Email</h2>
                    <input type="email" placeholder="Enter your Email" />
                    <h2>Phone Number</h2>
                    <input type="phone" placeholder="Enter your Phone Number" />
                   
                     <h2>Message</h2>
                    <textarea placeholder="Write your message here..."></textarea>

                    <button type="submit">Send Message</button>
                </form>
            </div>
            </div>
            <Footer />
            </div>
    );
}
     export default Contact