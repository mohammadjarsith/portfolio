import React from 'react'

const Footer = () => {
    return (
        <footer className="text-center" style={{ padding: '2rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            <p>Designed & Built by Mohammed Jarsith J</p>
            <p id="copyright">© {new Date().getFullYear()}</p>
        </footer>
    )
}

export default Footer
