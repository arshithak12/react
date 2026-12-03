
function AboutCard({ image, head, para }) {
    return (
        <div className="about-card">

           <img src={image} alt={head} />


            <h3>{head}</h3>

            <p>{para}</p>
        </div>
    )
}


function Image() {
    return (
        <div className="about-cards">
             <h2>Who We Are</h2>

            <p>
                We are a team of passionate developers and designers
                dedicated to creating modern digital experiences.
                Our goal is to deliver high quality websites that
                are easy to use and visually appealing.
            </p>

            <AboutCard
                image=""
                head="Our Mission"
                para="To build high quality websites that help businesses grow online."
            />

            <AboutCard
                image=""
                head="Our Vision"
                para="To become a trusted web development partner worldwide."
            />

            <AboutCard
                image=""
                head="Our Goal"
                para="Deliver modern, responsive and user-friendly websites."
            />

        </div>
    )
}
export default Image