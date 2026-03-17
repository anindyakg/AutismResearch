"use client";

import { useState } from 'react';

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
                </div>

                <div className="flex items-center gap-4">
                    <a href="#knowledge-graph" className="btn btn-primary hidden md:inline-flex">Try MVP</a>
                    
                    {/* Hamburger Icon */}
                    <button 
                        className="md:hidden text-white p-2"
                        onClick={toggleMenu}
                        aria-label="Toggle mobile menu"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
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
                <div className="md:hidden absolute top-[70px] left-0 right-0 bg-[#0a0a0c] border-b border-[rgba(255,255,255,0.08)] px-4 py-4 flex flex-col gap-4 shadow-xl z-50">
                    <a href="#knowledge-graph" className="text-[#a0a0a0] hover:text-white" onClick={toggleMenu}>Knowledge Graph</a>
                    <a href="#data-sources" className="text-[#a0a0a0] hover:text-white" onClick={toggleMenu}>Data Sources</a>
                    <a href="#connectivity" className="text-[#a0a0a0] hover:text-white" onClick={toggleMenu}>Connectivity Map</a>
                    <a href="#vision" className="text-[#a0a0a0] hover:text-white" onClick={toggleMenu}>The Vision</a>
                    <a href="#knowledge-graph" className="btn btn-primary mt-2 text-center" onClick={toggleMenu}>Try MVP</a>
                </div>
            )}
        </nav>
    );
}
