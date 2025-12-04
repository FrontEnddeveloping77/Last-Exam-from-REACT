import React from 'react';

const BlogCard = ({ image, day, month, title, description, categories, comments }) => {
    return (
        <div className="blog-card">
            <div className="blog-card-image">
                <img src={image} alt={title} />
                <div className="blog-date">
                    <span className="day">{day}</span>
                    <span className="month">{month}</span>
                </div>
            </div>
            <div className="blog-card-content">
                <h2>{title}</h2>
                <p>{description}</p>
                <div className="blog-meta">
                    <span>📁 {categories}</span>
                    <span>💬 {comments} Comments</span>
                </div>
            </div>
        </div>
    );
};

export default BlogCard;