import React, { useState } from "react";
import ServiceCard from '../Home/ServiceCard';

const Price = () => {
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

    return (
        <div>
            <div className="Blog-top">
                <h1>Pricing Plan</h1>
                <p>Home {'>>'} Pricing Plan</p>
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
        </div>
    )
}

export default Price
