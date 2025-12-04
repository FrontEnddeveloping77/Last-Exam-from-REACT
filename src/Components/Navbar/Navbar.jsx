import React, { useEffect, useState } from 'react';
import "./navbar.css";
import { Link } from 'react-router-dom';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 0) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <>
            <div className={`abdulaziz-navbar ${scrolled ? "scrolled" : ""}`}>
                <div className="abdulaziz-container">
                    <Link to="/">
                        <img src="https://preview.colorlib.com/theme/hipstyle/img/logo.png" alt="Hipstyle Logo" />
                    </Link>

                    <div className="menu-toggle" onClick={toggleMenu}>
                        <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} icon`}></i>
                    </div>

                    <ul className={`menu-list ${isMenuOpen ? 'active' : ''}`}>
                        <Link className='Link ' to="/">Home</Link>
                        <Link className='Link ' to="/about">About</Link>
                        <Link className='Link ' to="/service">Service</Link>

                        <li className='Link dropdown-item'>
                            <Link to="/blog" className='Link2 dropdown'>Blog</Link>
                            <ul className='dropdown-menu blog-dropdown'>
                                <li><Link to="/blog" className='dropdown-link'>Blog</Link></li>
                                <li><Link to="/singleblog" className='dropdown-link'>Single Blog</Link></li>
                            </ul>
                        </li>

                        <li className='Link dropdown-item pages-dropdown-parent'>
                            <Link to="" className='Link2 dropdown2'>Pages</Link>
                            <ul className='dropdown-menu pages-dropdown'>
                                <li><Link to="/team" className='dropdown-link'>Team</Link></li>
                                <li><Link to="/price" className='dropdown-link'>Price</Link></li>
                                <li><Link to="/elements" className='dropdown-link'>Elements</Link></li>
                            </ul>
                        </li>

                        <Link className='Link ' to="/contact">Contact</Link>
                    </ul>
                </div>
            </div>
        </>
    )
}

export default Navbar