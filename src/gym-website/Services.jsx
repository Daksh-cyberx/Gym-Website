import React from 'react'
import '../App.css'

const services = [
  {
    icon: "💪",
    title: "Weight Training",
    desc: "Build strength, increase muscle mass, and improve overall fitness with guided weight programs."
  },
  {
    icon: "🏃",
    title: "Cardio Training",
    desc: "Boost endurance, burn calories, and enhance heart health with intense cardio sessions."
  },
  {
    icon: "🥗",
    title: "Diet Plans",
    desc: "Customized nutrition plans designed to match your fitness goals and lifestyle."
  },
  {
    icon: "🧘",
    title: "Yoga",
    desc: "Improve flexibility, balance, and mental peace through guided yoga sessions."
  }
];

const Services = () => {
    return (
        <section id="services" className="services">
            <h2 className="services-title">Our Services</h2>

            <div className="services-container">
                {services.map((service, index) => (
                    <div className="service-card" key={index}>
                        <div className="icon">{service.icon}</div>
                        <h3>{service.title}</h3>
                        <p>{service.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Services