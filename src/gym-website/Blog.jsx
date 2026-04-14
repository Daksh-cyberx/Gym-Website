import React from 'react'
import '../App.css'

const blogs = [
  {
    title: "Top 5 Exercises for Muscle Growth",
    desc: "Discover the most effective workouts to build strength and muscle faster.",
    date: "March 2026"
  },
  {
    title: "Healthy Diet Tips for Fitness",
    desc: "Learn how proper nutrition can boost your performance and recovery.",
    date: "February 2026"
  },
  {
    title: "Cardio vs Weight Training",
    desc: "Understand which workout suits your goals and how to balance both.",
    date: "January 2026"
  }
];

const Blog = () => {
    return (
        <section id="blog" className="blog">
            <div className="blog-overlay">

                <h2 className="blog-title">Our Blog</h2>

                <div className="blog-container">
                    {blogs.map((blog, index) => (
                        <div className="blog-card" key={index}>
                            <span className="blog-date">{blog.date}</span>
                            <h3>{blog.title}</h3>
                            <p>{blog.desc}</p>
                            <button className="blog-btn">Read More</button>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default Blog