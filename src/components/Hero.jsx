import React, { useEffect } from 'react'

const Hero = () => {
    useEffect(() => {
        const textToType = "I build things for the web.";
        const typingElement = document.getElementById('typing-text');
        let charIndex = 0;

        // Reset text content on mount to prevent duplication in development
        if (typingElement) typingElement.textContent = '';

        function typeText() {
            if (typingElement && charIndex < textToType.length) {
                typingElement.textContent += textToType.charAt(charIndex);
                charIndex++;
                setTimeout(typeText, 100);
            }
        }

        const timer = setTimeout(typeText, 1000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <section id="hero" className="section flex items-center justify-center"
            style={{ minHeight: '100vh', paddingTop: 'var(--header-height)' }}>
            <div className="container text-center">
                <p className="text-accent fade-in" style={{ marginTop: '5rem' }}>Hi, my name is</p>
                <h1 className="fade-in" style={{ fontSize: 'clamp(3rem, 5vw, 5rem)', fontWeight: 800, margin: '0.5rem 0' }}>
                    <span className="text-gradient">Mohammed Jarsith J.</span><br />
                    <span id="typing-text"></span><span className="cursor">|</span>
                </h1>
                <p className="fade-in"
                    style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '1.5rem auto' }}>
                    A &lt;Full Stack Developer /&gt;
                </p>
                <div className="fade-in" style={{ marginTop: '2rem' }}>
                    <a href="#projects" className="btn btn-primary">Check out my work</a>
                </div>

                <div className="scroll-indicator fade-in" style={{ marginTop: '4rem', animationDelay: '1s' }}>
                    <div className="mouse">
                        <div className="wheel"></div>
                    </div>
                    <div className="arrow-down"></div>
                </div>
            </div>
        </section>
    )
}

export default Hero
