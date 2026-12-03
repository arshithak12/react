import '../App.css'

import Navbar from '../components/navbar.jsx'
import Hero from '../components/hero.jsx'
import Footer from '../components/footer.jsx'

     function About(){
        return(
        <div>
            <Navbar />

            <Hero
            title="About Us"
            description="MyWebsite is a modern web development company focused on building responsive,fast and user-friendly websites.We help businesses 
            grow their online presence with proffessional design and development solutions."
            buttonText="Know More"
            image=""
            />
            <Footer />
        </div>
        );
     }
     export default About
