function Service({ image, head, para }) {
    return (
        <div className="card">

            <img src={image}  alt={head} />

            <h3>{head}</h3>

            <p>{para}</p>

        </div>
    )
}


function Card() {
    return (
        <div className="service">
            <h1>Our Services</h1>

            <p>
                We provide high-quality web solutions to help
                your business grow online.
            </p>

            <Service
                image="https://cdn-icons-png.flaticon.com/512/1005/1005141.png"
                head="Web Design"
                para="We create modern and attractive website designs that improve user experience and engagement."
            />

            <Service
                image="https://cdn-icons-png.flaticon.com/512/2306/2306173.png"
                head="Web Development"
                para="Custom website development using latest technologies for fast and secure performance."
            />

            <Service
                image="https://cdn-icons-png.flaticon.com/512/545/545245.png"
                head="Responsive Design"
                para="Mobile-friendly websites that work perfectly on all devices."
            />

            <Service
                image="https://cdn-icons-png.flaticon.com/512/1828/1828817.png"
                head="UI/UX Design"
                para="Clean and professional user interface for better usability."
            />

            <Service
                image="https://cdn-icons-png.flaticon.com/512/2936/2936630.png"
                head="SEO Optimization"
                para="Improve search engine ranking and increase website traffic."
            />

            <Service
                image="https://cdn-icons-png.flaticon.com/512/1006/1006363.png"
                head="Website Maintenance"
                para="Regular updates, bug fixing and performance monitoring."
            />

        </div>
    )
}


  export default Card