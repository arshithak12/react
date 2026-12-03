function OurTeam({ image, name, role }) {
    return (
        <div className="member">
            <img src={image} alt={name} />

            <h4>{name}</h4>

            <p>{role}</p>
        </div>
    )
}


function Team() {
    return (
        <div className="our-team">

            <h2>Our Team</h2>

            <div className="members">

                <OurTeam
                    image="https://images.unsplash.com/photo-1494790108377-be9c29b29330"
                    name="Sarah"
                    role="UI Designer"
                />

                <OurTeam
                    image="https://images.unsplash.com/photo-1500648767791-00dcc994a43e"
                    name="John"
                    role="Web Developer"
                />

                <OurTeam
                    image="https://images.unsplash.com/photo-1534528741775-53994a69daeb"
                    name="Emily"
                    role="Project Manager"
                />

            </div>
        </div>
    )
}
export default Team