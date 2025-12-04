import React from 'react';
import './ServicesCard.css';

const ServiceCards = ({ service }) => {
    return (
        <div className="service-card">
            <div className="service-icon">
                <div className="icon-circle">
                    <img
                        src={service.image}
                        alt={service.name}
                        className="service-image"
                    />
                </div>
            </div>

            <div className="service-details">
                <h3 className="service-name">{service.name}</h3>
                <p className="service-description">{service.description}</p>
            </div>

            <div className="service-divider"></div>

            <div className="service-price">
                <span className="price">{service.price}</span>
            </div>
        </div>
    );
};

export default ServiceCards;