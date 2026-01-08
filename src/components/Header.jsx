import React from 'react'

const Header = () => {
    return (
        <header id="main-header" className="glass">
            <div className="container flex items-center justify-between" style={{ height: '100%' }}>
                <a href="#" className="logo text-gradient" style={{ fontSize: '1.5rem', fontWeight: 700 }}>Portfolio.</a>

                <nav>
                    <ul className="flex gap-md">
                        <li><a href="#hero">Home</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#projects">Work</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </nav>
            </div>
        </header>
    )
}

export default Header
