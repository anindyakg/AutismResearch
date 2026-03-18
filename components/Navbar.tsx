"use client";

import { useState } from 'react';

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [showEmail, setShowEmail] = useState(false);

    const toggleMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <nav className="navbar">
            <div className="nav-container">
                <a href="#" className="logo">
                    <div className="logo-icon"></div>
                    AutismResearch.ai
                </a>
                
                {/* Desktop Links */}
                <div className="nav-links">
                    <a href="#knowledge-graph">Knowledge Graph</a>
                    <a href="#data-sources">Data Sources</a>
                    <a href="#connectivity">Connectivity Map</a>
                    <a href="#vision">The Vision</a>
                    <a 
                        href="mailto:contact@autismresearch.ai" 
                        onClick={(e) => { 
                            e.preventDefault(); 
                            setShowEmail(true); 
                            window.location.href = "mailto:contact@autismresearch.ai"; 
                        }}
                    >
                        {showEmail ? 'contact@autismresearch.ai' : 'Contact'}
                    </a>
                </div>

                <div className="navbar-actions">
                    <a href="#knowledge-graph" className="btn btn-primary try-mvp-btn">Try MVP</a>
                    
                    {/* Hamburger Icon */}
                    <button 
                        className="hamburger-btn"
                        onClick={toggleMenu}
                        aria-label="Toggle mobile menu"
                    >
                        <svg className="hamburger-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            {isMobileMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMobileMenuOpen && (
                <div className="mobile-menu-dropdown">
                    <a href="#knowledge-graph" onClick={toggleMenu}>Knowledge Graph</a>
                    <a href="#data-sources" onClick={toggleMenu}>Data Sources</a>
                    <a href="#connectivity" onClick={toggleMenu}>Connectivity Map</a>
                    <a href="#vision" onClick={toggleMenu}>The Vision</a>
                    <a 
                        href="mailto:contact@autismresearch.ai" 
                        onClick={(e) => { 
                            e.preventDefault(); 
                            setShowEmail(true); 
                            window.location.href = "mailto:contact@autismresearch.ai"; 
                        }}
                    >
                        {showEmail ? 'contact@autismresearch.ai' : 'Contact'}
                    </a>
                    <a href="#knowledge-graph" className="btn btn-primary try-mvp-mobile-btn" onClick={toggleMenu}>Try MVP</a>
                </div>
            )}
        </nav>
    );
}
