
import '../App.css'

import Navbar from '../components/navbar.jsx'
import Features from '../components/features.jsx'
import Footer from '../components/footer.jsx'

    function Service(){
        return(
        <div>
            <Navbar />

            <section className="service">
            <h1>Our Services</h1>

            <p>
                We provide high-quality web solutions to help your business grow online.
            </p>
            <div className="cards">
                <Features />
                
            </div>
            </section>
            
            <Footer />

            </div>
        
        );
     }
     export default Service