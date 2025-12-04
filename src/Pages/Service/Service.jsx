import React, { useState } from "react";
import barber from "../../Assets/barber.png"
import barberbros2 from '../../Data/Umarxondata2'

const Service = () => {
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
    return (
        <div>
            <div className="Blog-top">
                <h1>Our Service</h1>
                <p>Home {'>>'} Service</p>
            </div>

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

export default Service
