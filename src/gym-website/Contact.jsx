import React from 'react'
import '../App.css'

const Contact = () => {
    return (
        <section id="contact" className="contact">
      
      {/* BIG BACKGROUND TEXT */}
      <h1 className="bg-text">GYM LIFE</h1>

      <div className="contact-container">
        
        {/* LEFT TEXT */}
        <div className="contact-info">
          <h2>Contact Us</h2>
          <p>
            Have questions or ready to start your fitness journey? 
            Reach out to GymLife and let’s build your strongest version.
          </p>

          <p>Email: gymlife@email.com</p>
          <p>Phone: +91 9876543210</p>
        </div>

        {/* RIGHT FORM */}
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="4"></textarea>
          <button type="submit">Send Message</button>
        </form>

      </div>
    </section>
    )
}

export default Contact