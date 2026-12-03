function FeatureCard({ image,head,para }){
        return(
            <div className="card">
                <img src={image} alt={head} />
                <h3>{head}</h3>
                <p>{para}.</p>
            </div>
        );

    }
    function Features(){
        return(
            <section>
                <h2>Our features </h2>
                <div className="cards">
                    <FeatureCard 
                    image=""
                    head="fast performance"
                    para="Optimized websites for fast loading speed"
                   />
                    <FeatureCard 
                    image=""
                    head="Responsive Design"
                    para="Works perfectly on mobile and desktop"
                   />
                    <FeatureCard 
                    image=""
                    head="Modern UI"
                    para="Wclean and proffesional interface design"
                    />
                </div>
            </section>
        );
    }
    export default Features