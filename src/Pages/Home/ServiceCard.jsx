import React from 'react';

const ServiceCard = ({ image, title, description }) => {
    return (
        <div
            style={{
                backgroundColor: 'white',
                borderRadius: '8px',
                padding: '20px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                maxWidth: '320px',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
            }}
        >
            <div style={{
                width: '100%',
                height: '200px',
                borderRadius: '8px',
                overflow: 'hidden',
                marginBottom: '20px'
            }}>
                <img
                    src={image}
                    alt={title}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                    }}
                />
            </div>

            <h3 style={{
                fontSize: '22px',
                fontWeight: '600',
                color: '#2c3e50',
                marginBottom: '15px',
                textAlign: 'center',
                fontFamily: 'Georgia, serif'
            }}>
                {title}
            </h3>

            <p style={{
                fontSize: '14px',
                color: '#7f8c8d',
                lineHeight: '1.6',
                textAlign: 'center',
                marginBottom: '20px'
            }}>
                {description}
            </p>

            <button
                style={{
                    width: '100%',
                    padding: '12px 24px',
                    backgroundColor: '#2c3e50',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    transition: 'background-color 0.3s ease'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = '#34495e'}
                onMouseLeave={(e) => e.target.style.backgroundColor = '#2c3e50'}
            >
                Read More
            </button>
        </div>
    );
};

export default ServiceCard;