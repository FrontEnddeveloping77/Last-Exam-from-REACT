import React from 'react';

const Sidebar = () => {
    const categories = [
        { name: 'Restaurant food', count: 37 },
        { name: 'Travel news', count: 10 },
        { name: 'Modern technology', count: 3 },
        { name: 'Product', count: 11 },
        { name: 'Inspiration', count: 21 },
        { name: 'Health Care', count: 9 },
    ];

    const recentPosts = [
        { title: 'From life was you fish...', date: 'January 12, 2019', image: 'https://picsum.photos/80/80?random=1' },
        { title: 'The Amazing Hubble', date: '02 Hours ago', image: 'https://picsum.photos/80/80?random=2' },
        { title: 'Astronomy Or Astrology', date: '03 Hours ago', image: 'https://picsum.photos/80/80?random=3' },
        { title: 'Asteroids telescope', date: '01 Hours ago', image: 'https://picsum.photos/80/80?random=4' },
    ];

    const tags = ['project', 'love', 'technology', 'travel', 'restaurant', 'life style', 'design', 'illustration'];

    const instagramImages = [
        'https://picsum.photos/100/100?random=10',
        'https://picsum.photos/100/100?random=11',
        'https://picsum.photos/100/100?random=12',
        'https://picsum.photos/100/100?random=13',
        'https://picsum.photos/100/100?random=14',
        'https://picsum.photos/100/100?random=15',
    ];

    return (
        <aside className="blog-sidebar">
            {/* Search */}
            <div className="sidebar-widget">
                <div className="search-box">
                    <input type="text" placeholder="Search Keyword" />
                    <button>🔍</button>
                </div>
            </div>

            {/* Category */}
            <div className="sidebar-widget">
                <h3>Category</h3>
                <ul className="category-list">
                    {categories.map((cat, index) => (
                        <li key={index}>
                            {cat.name} <span>({cat.count})</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Recent Posts */}
            <div className="sidebar-widget">
                <h3>Recent Post</h3>
                {recentPosts.map((post, index) => (
                    <div className="recent-post" key={index}>
                        <div className="recent-post-image">
                            <img src={post.image} alt={post.title} />
                        </div>
                        <div className="recent-post-content">
                            <h4>{post.title}</h4>
                            <span>{post.date}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Tag Clouds */}
            <div className="sidebar-widget">
                <h3>Tag Clouds</h3>
                <div className="tag-clouds">
                    {tags.map((tag, index) => (
                        <span key={index}>{tag}</span>
                    ))}
                </div>
            </div>

            {/* Instagram Feeds */}
            <div className="sidebar-widget">
                <h3>Instagram Feeds</h3>
                <div className="instagram-feeds">
                    {instagramImages.map((img, index) => (
                        <img src={img} alt={`instagram-${index}`} key={index} />
                    ))}
                </div>
            </div>

            {/* Newsletter */}
            <div className="sidebar-widget">
                <h3>Newsletter</h3>
                <div className="newsletter-box">
                    <input type="email" placeholder="Enter email" />
                    <button>Subscribe</button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;