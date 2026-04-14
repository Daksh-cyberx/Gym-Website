import React from 'react'
import gym1 from "../assets/gym1.jpg"
import gym2 from "../assets/gym2.avif"
import gym3 from "../assets/gym3.avif"
import '../App.css'

const About = () => {
    return (
        <section id="about" className="about-bg">
            <div className="about-overlay">

                <div className="about-content">
                    <h2>About Us</h2>

                    <p>
                        We provide world-class fitness training with modern equipment and
                        expert trainers. Our mission is to transform your body and lifestyle.
                    </p>

                    <p>
                        At GymLife, we focus on building strength, endurance, and confidence.
                        Our personalized training programs help you achieve faster results
                        while maintaining proper health and discipline.
                    </p>

                    <p>
                        What makes us unique is our supportive environment, advanced
                        techniques, and commitment to helping every individual reach their
                        full potential.
                    </p>
                </div>

                {/* IMAGE SECTION */}
                <div className="about-images">
                    <img src={gym1} alt="gym1" />
                    <img src={gym2} alt="gym2" />
                    <img src={gym3} alt="gym3" />
                </div>

            </div>
        </section>
    )
}

export default About