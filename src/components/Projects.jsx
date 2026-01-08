import React from 'react'

const Projects = () => {
    return (
        <section id="projects" className="section">
            <div className="container">
                <h2 className="fade-in" style={{ fontSize: '2rem', marginBottom: '2rem' }}><span className="text-accent">02.</span> Some
                    Things I've Built</h2>

                <div className="projects-grid grid gap-md" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
                    {/* Project Card 1 */}
                    <article className="project-card fade-in"
                        style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '8px' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Multimodal Stress Detection System</h3>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                            The Multimodal Stress Detection System identifies stress levels by analyzing data from multiple sources such as facial expressions, voice, and behavioral patterns. Using machine learning, it improves accuracy and supports applications in mental health, workplace wellness, and safety monitoring.
                        </p>
                        <ul className="flex gap-md" style={{ fontSize: '0.85rem', color: 'var(--text-accent)', marginBottom: '1rem' }}>
                            <li>VS Code</li>
                            <li>Sublime Text</li>
                            <li>Atom</li>
                        </ul>
                        <div className="links">
                            <a href="#" className="btn btn-outline" style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}>View Project</a>
                        </div>
                    </article>

                    {/* Project Card 2 */}
                    <article className="project-card fade-in"
                        style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '8px' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Billing Software</h3>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                            The Billing Software is a web-based application designed to manage sales, generate invoices, track payments, and maintain customer records. It improves billing accuracy, reduces manual errors, and helps businesses streamline daily operations with a simple and user-friendly interface.
                        </p>
                        <ul className="flex gap-md" style={{ fontSize: '0.85rem', color: 'var(--text-accent)', marginBottom: '1rem' }}>
                            <li>VScode</li>
                            <li>Sublime Text</li>
                            <li>Atom</li>
                        </ul>
                        <div className="links">
                            <a href="#" className="btn btn-outline" style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}>View Project</a>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    )
}

export default Projects
