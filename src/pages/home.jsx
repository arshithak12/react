
import '../App.css'

import Navbar from '../components/navbar.jsx'
import Hero from '../components/hero.jsx'
import Features from '../components/features.jsx'
import Footer from '../components/footer.jsx'

 
    function Home(){
        return(
        <div>
            <Navbar />

            <Hero
            title="Welcome to MyWebsite"
            description="We create modern and responsive  and user-friendly websites.Build your own website."
            buttonText="Get Started"
            image=""
            />
            <Features />
            <Footer />
        </div>
        );
     }
     export default Home

     