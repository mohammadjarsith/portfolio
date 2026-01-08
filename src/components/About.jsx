import React from 'react'
import profileImg from '../assets/profile.jpg'

const About = () => {
    return (
        <section id="about" className="section">
            <div className="container">
                <h2 className="fade-in" style={{ fontSize: '2rem', marginBottom: '2rem' }}><span className="text-accent">01.</span> About Me
                </h2>
                <div className="grid fade-in" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    <div className="about-text">
                        <p style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                            Hello! My name is Mohammed Jarsith J, and I’m passionate about creating meaningful digital experiences on the web. My journey into web development began with a curiosity for how websites work, which quickly grew into a strong interest in designing and building interactive, user-friendly interfaces. Over time, I’ve developed solid skills in HTML, CSS, JavaScript, UI/UX design, and full-stack development, and I enjoy turning ideas into functional, visually appealing web solutions.
                        </p>
                        <p style={{ color: 'var(--text-secondary)' }}>
                            Fast-forward to today, I’m actively working on building modern, responsive, and user-friendly websites and applications. My current focus is on creating accessible, intuitive, and business-oriented digital experiences using clean design principles and efficient full-stack technologies. I enjoy solving real-world problems through code and continuously improving my skills to deliver high-quality, scalable solutions.
                        </p>
                    </div>
                    <div className="about-visual flex justify-center items-center">
                        <div style={{ position: 'relative', width: '250px', height: '250px' }}>
                            <img
                                src={profileImg}
                                alt="Profile"
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    borderRadius: '10px',
                                    border: '2px solid var(--primary)',
                                    position: 'relative',
                                    zIndex: 1,
                                    display: 'block'
                                }}
                            />
                            <div
                                style={{ position: 'absolute', top: '20px', left: '20px', width: '100%', height: '100%', border: '2px solid var(--text-accent)', borderRadius: '10px', zIndex: 0 }}>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
