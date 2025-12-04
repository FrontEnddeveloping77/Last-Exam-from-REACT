import React, { useState, useEffect } from "react";
import "./Home.css"
import ServiceCard from './ServiceCard';
import ServiceCards from './ServiceCards';
import { servicesData } from '../../Data/Data';
import BookingForm from "../../Components/BookingForm/BookingForm";
import barberbros from '../../Data/UmarxonData1'
import barberbros2 from '../../Data/Umarxondata2'
import barber from "../../Assets/barber.png"

const Home = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const testimonials = [
        {
            id: 1,
            text: "Also made from. Give may saying meat there from heaven...",
            name: "Mosan Cameron",
            title: "Executive of fedex",
            image: "https://preview.colorlib.com/theme/hipstyle/img/client/client_1.png"
        },
        {
            id: 2,
            text: "Also made from. Give may saying meat there from heaven...",
            name: "Mosan Cameron",
            title: "Executive of fedex",
            image: "https://preview.colorlib.com/theme/hipstyle/img/client/client_1.png"
        },
        {
            id: 3,
            text: "Also made from. Give may saying meat there from heaven...",
            name: "Mosan Cameron",
            title: "Executive of fedex",
            image: "https://preview.colorlib.com/theme/hipstyle/img/client/client_1.png"
        },
        {
            id: 4,
            text: "Also made from. Give may saying meat there from heaven...",
            name: "Mosan Cameron",
            title: "Executive of fedex",
            image: "https://preview.colorlib.com/theme/hipstyle/img/client/client_1.png"
        },
        // ... boshqa testimoniallar
    ];

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    const services = [
        {
            id: 1,
            image: 'https://preview.colorlib.com/theme/hipstyle/img/service/single_service_1.png',
            title: 'Stylish Hair Cut',
            description: 'Good morning forth gathering does god gathering man and had moveth there dry so dominion rule divided had'
        },
        {
            id: 2,
            image: 'https://preview.colorlib.com/theme/hipstyle/img/service/single_service_2.png',
            title: 'Wedding Hair',
            description: 'Good morning forth gathering does god gathering man and had moveth there dry so dominion rule divided had'
        },
        {
            id: 3,
            image: 'https://preview.colorlib.com/theme/hipstyle/img/service/single_service_3.png',
            title: 'Color & Hair Wash',
            description: 'Good morning forth gathering does god gathering man and had moveth there dry so dominion rule divided had'
        }
    ];

    const styles = {
        tillo1: {
            minHeight: '100vh',
            backgroundColor: '#f9fafb',
            padding: '64px 16px',
        },
        tillo2: {
            maxWidth: '1280px',
            margin: '0 auto',
        },
        grid: {
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '48px',
            alignItems: 'center',
        },
        tillo3: {
            position: 'relative',
        },
        tillo4: {
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '16px',
        },
        decoration: {
            position: 'absolute',
            width: '64px',
            height: '64px',
            opacity: 0.2,
        },
        decorationTopLeft: {
            top: '-32px',
            left: '-32px',
        },
        decorationBottomRight: {
            bottom: '-32px',
            right: '-32px',
            transform: 'rotate(45deg)',
        },
        tillo5: {
            height: '384px',
            backgroundColor: '#d1d5db',
            borderRadius: '8px',
            overflow: 'hidden',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        },
        tillo6: {
            height: '384px',
            backgroundColor: '#d1d5db',
            borderRadius: '8px',
            overflow: 'hidden',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
            marginTop: '48px',
        },
        image: {
            width: '100%',
            height: '100%',
            objectFit: 'cover',
        },
        tillo7: {
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
        },
        tillo8: {
            display: 'inline-block',
            color: '#ef4444',
            fontWeight: '600',
            fontSize: '14px',
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            backgroundColor: '#fef2f2',
            padding: '8px 16px',
            borderRadius: '4px',
        },
        tillo10: {
            fontSize: '48px',
            fontWeight: 'bold',
            color: '#111827',
            lineHeight: '1.2',
            margin: 0,
        },
        tillo11: {
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
        },
        tillo12: {
            color: '#4b5563',
            lineHeight: '1.75',
            margin: 0,
        },
        tillo13: {
            backgroundColor: '#1f2934',
            color: 'white',
            fontWeight: '600',
            padding: '12px 32px',
            borderRadius: '4px',
            border: 'none',
            cursor: 'pointer',
            fontSize: '16px',
            transition: 'background-color 0.3s',
            marginTop: '16px',
            display: 'inline-block',
            width: 'fit-content',
        },
    };

    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    if (mediaQuery.matches) {
        styles.grid.gridTemplateColumns = '1fr 1fr';
    }
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 50) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener("scroll", toggleVisibility);

        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };
    return (
        <div>
            <div className="abdulaziz-first-win">
                <img className='abdulaziz-rasm' src="https://preview.colorlib.com/theme/hipstyle/img/banner_bg.png.webp" alt="" />
                <div className="texts">
                    <h3>Feel like home</h3>
                    <h1>Good Look Guaranteed</h1>
                    <p>Divide give Dominion wont deep he them seed thing open sixth beast don't yea very it meat yielding for air in without one upon it without, his creepeth tree gathering behold and, greater have given deep his</p>
                    <div className="btns">
                        <button>Book now</button>
                        <button>Contact Us</button>
                    </div>
                </div>
            </div>

            <div style={styles.tillo1}>
                <div style={styles.tillo2}>
                    <div style={styles.grid}>
                        <div style={styles.tillo3}>
                            <div style={styles.tillo4}>
                                <svg style={{ ...styles.decoration, ...styles.decorationTopLeft }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="6" cy="6" r="3" />
                                    <circle cx="6" cy="18" r="3" />
                                    <line x1="6" y1="9" x2="12" y2="12" />
                                    <line x1="6" y1="15" x2="12" y2="12" />
                                    <line x1="12" y1="12" x2="19" y2="5" />
                                </svg>

                                <div style={styles.tillo5}>
                                    <img
                                        src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&h=600&fit=crop"
                                        alt="Barber cutting hair"
                                        style={styles.image}
                                    />
                                </div>

                                <div style={styles.tillo6}>
                                    <img
                                        src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=400&h=600&fit=crop"
                                        alt="Beard trimming"
                                        style={styles.image}
                                    />
                                </div>

                                <svg style={{ ...styles.decoration, ...styles.decorationBottomRight }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <rect x="4" y="8" width="16" height="8" rx="2" />
                                    <line x1="12" y1="2" x2="12" y2="8" />
                                </svg>
                            </div>
                        </div>

                        <div style={styles.tillo7}>
                            <div>
                                <span style={styles.tillo8}>ABOUT US</span>
                            </div>

                            <h2 style={styles.tillo10}>
                                Connect with your dream style
                            </h2>

                            <div style={styles.tillo11}>
                                <p style={styles.tillo12}>
                                    Seed spirit replenish cattle one moved air created. Them fill dont be fed isnt to he shall god good spirit they are the. Hath Itself their second ifruitful a moving their creature living every i replenish land and had hen lesser for their good quality products
                                </p>

                                <p style={styles.tillo12}>
                                    Seed spirit replenish cattle one moved air created. Them fill dont be fed isnt to he shall god good spirit they are the. Hath Itself their second ifruitful a moving their creature living every
                                </p>
                            </div>

                            <button
                                style={styles.tillo13}
                                onMouseEnter={(e) => e.target.style.backgroundColor = '#111827'}
                                onMouseLeave={(e) => e.target.style.backgroundColor = '#1f2937'}
                            >
                                Read More
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className={`ToTopBTN ${isVisible ? "show" : ""}`}
                onClick={scrollToTop}>
                <i class="fa-solid fa-up-to-line"></i>
            </div>

            <div style={{
                minHeight: '100vh',
                backgroundColor: '#f8f9fa',
                padding: '60px 20px',
                fontFamily: 'system-ui, -apple-system, sans-serif'
            }}>
                <div style={{
                    maxWidth: '1200px',
                    margin: '0 auto'
                }}>
                    <div style={{
                        textAlign: 'center',
                        marginBottom: '60px'
                    }}>
                        <div style={{
                            width: '60px',
                            height: '60px',
                            margin: '0 auto 20px',
                            backgroundColor: '#e74c3c',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                                <path d="M2 17l10 5 10-5" />
                                <path d="M2 12l10 5 10-5" />
                            </svg>
                        </div>

                        <h1 style={{
                            fontSize: '42px',
                            fontWeight: '600',
                            color: '#2c3e50',
                            marginBottom: '20px',
                            fontFamily: 'Georgia, serif'
                        }}>
                            Service Expectation
                        </h1>

                        <p style={{
                            fontSize: '16px',
                            color: '#7f8c8d',
                            maxWidth: '600px',
                            margin: '0 auto',
                            lineHeight: '1.6'
                        }}>
                            Good morning forth gathering doesn't god gathering man and had moveth there dry sixth dominion rule divided behold after had he did not move
                        </p>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '30px',
                        justifyItems: 'center'
                    }}>
                        {services.map(service => (
                            <ServiceCard
                                key={service.id}
                                image={service.image}
                                title={service.title}
                                description={service.description}
                            />
                        ))}
                    </div>
                </div>
            </div>

            <div className="pricing-container">
                <div className="pricing-wrapper">
                    <div className="header">
                        <div className="header-icon">
                            <svg
                                width="32"
                                height="32"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <circle cx="9" cy="12" r="1" />
                                <circle cx="15" cy="12" r="1" />
                                <path d="M12 2v7m-2 3l2-2 2 2m-2 5v5" />
                            </svg>
                        </div>
                        <h1 className="header-title">Pricing Plan</h1>
                        <p className="header-description">
                            Good morning forth gathering doesn't god gathering man and had moveth
                            there dry sixth dominion rule divided behold after had he did not move.
                        </p>
                    </div>
                    <div className="services-grid">
                        {servicesData.map((service) => (
                            <ServiceCards key={service.id} service={service} />
                        ))}
                    </div>
                </div>
            </div>

            <div className="testimonial-slider-container">
                <div className="slider-wrapper">
                    {/* Quote Icon */}
                    <div className="quote-icon-wrapper">
                        <svg className="quote-icon" viewBox="0 0 24 24">
                            <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
                        </svg>
                    </div>

                    {/* Slider Content */}
                    <div className="testimonial-content-wrapper">
                        <div
                            className="testimonial-track"
                            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                        >
                            {testimonials.map((testimonial) => (
                                <div key={testimonial.id} className="testimonial-slide">
                                    <p className="testimonial-text">{testimonial.text}</p>
                                    <div className="testimonial-author">
                                        <img src={testimonial.image} alt={testimonial.name} className="author-image" />
                                        <h3 className="author-name">{testimonial.name}</h3>
                                        <p className="author-title">{testimonial.title}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="slider-controls">
                        <button onClick={prevSlide} className="nav-button">
                            <svg viewBox="0 0 24 24">
                                <polyline points="15 18 9 12 15 6"></polyline>
                            </svg>
                        </button>

                        <div className="dots-container">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => goToSlide(index)}
                                    className={`dot ${currentSlide === index ? 'active' : ''}`}
                                />
                            ))}
                        </div>

                        <button onClick={nextSlide} className="nav-button">
                            <svg viewBox="0 0 24 24">
                                <polyline points="9 18 15 12 9 6"></polyline>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            <div className="umar-div">
                <img className='umar-barber' src={barber} alt="" />
                <h1 className='umar-h1'>Meet our artist</h1>
                <p className='umar-p'>
                    Good morning forth gathering doesn't god gathering man and had moveth there dry sixth dominion rule <br />
                    divided behold after had he did not move .
                </p>

                <div className="barberbrooo">
                    {barberbros.map((barberbro) => (
                        <div key={barberbro.id}>
                            <img className='barimageee' src={barberbro.image} alt="" />
                            <div className="barcard">
                                <span>
                                    <span className='bartexts'>
                                        <h2 className='barh2'>{barberbro.name}</h2>
                                        <p className='barp'>Chef Master</p>
                                    </span>
                                    <span className='baricons'>
                                        <div className="baricon"><i className='fa' class="fa-brands fa-facebook-f" ></i></div>
                                        <div className="baricon"><i className='fa' class="fa-brands fa-twitter" ></i></div>
                                        <div className="baricon"><i className='fa' class="fa-brands fa-instagram" ></i></div>
                                        <div className="baricon"><i className='fa' class="fa-brands fa-skype" ></i></div>
                                    </span>
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <BookingForm />

            <div className="umar-div">
                <span className='margin'>
                    <img className='umar-barber' src={barber} alt="" />
                    <h1 className='umar-h1'>Latest Style News</h1>
                    <p className='umar-p'>Good morning forth gathering doesn't god gathering man and had moveth there dry sixth <br />
                        dominion rule divided behold after had he did not move .</p>

                    <div className='barberbros2div'>
                        {barberbros2.map((barberbro2) => (
                            <div key={barberbro2.id} className="barberbros2">
                                <img src={barberbro2.image} alt="" />
                                <p className='bp'><span className='red'>art, illustration</span> | March 30, 2019</p>
                                <h2 className='bh'>{barberbro2.title}</h2>
                                <p className='bd'>{barberbro2.description}</p>
                                <button className='readmore'>Read More</button>
                            </div>
                        ))}
                    </div>
                </span>
            </div>
        </div>
    )
}

export default Home
