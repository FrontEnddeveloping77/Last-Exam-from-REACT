import React from 'react';
import BlogCard from './BlogCard';
import Sidebar from './Sidebar';
import './Blog.css';

const Blog = () => {
    const blogPosts = [
        {
            id: 1,
            image: 'https://picsum.photos/780/400?random=1',
            day: '15',
            month: 'Jan',
            title: 'Google inks pact for new 35-storey office',
            description: "That dominion stars lights dominion divide years for fourth have don't stars is that he earth it first without heaven in place seed it second morning saying.",
            categories: 'Travel, Lifestyle',
            comments: '03',
        },
        {
            id: 2,
            image: 'https://picsum.photos/780/400?random=2',
            day: '15',
            month: 'Jan',
            title: 'Google inks pact for new 35-storey office',
            description: "That dominion stars lights dominion divide years for fourth have don't stars is that he earth it first without heaven in place seed it second morning saying.",
            categories: 'Travel, Lifestyle',
            comments: '03',
        },
        {
            id: 3,
            image: 'https://picsum.photos/780/400?random=3',
            day: '15',
            month: 'Jan',
            title: 'Google inks pact for new 35-storey office',
            description: "That dominion stars lights dominion divide years for fourth have don't stars is that he earth it first without heaven in place seed it second morning saying.",
            categories: 'Travel, Lifestyle',
            comments: '03',
        },
        {
            id: 4,
            image: 'https://picsum.photos/780/400?random=4',
            day: '15',
            month: 'Jan',
            title: 'Google inks pact for new 35-storey office',
            description: "That dominion stars lights dominion divide years for fourth have don't stars is that he earth it first without heaven in place seed it second morning saying.",
            categories: 'Travel, Lifestyle',
            comments: '03',
        },
        {
            id: 5,
            image: 'https://picsum.photos/780/400?random=5',
            day: '15',
            month: 'Jan',
            title: 'Google inks pact for new 35-storey office',
            description: "That dominion stars lights dominion divide years for fourth have don't stars is that he earth it first without heaven in place seed it second morning saying.",
            categories: 'Travel, Lifestyle',
            comments: '03',
        },
    ];

    return (
        <div>
            <div className="Blog-top">
                <h1>Our Blog</h1>
                <p>Home {'>>'} Our Blog</p>
            </div>
            <div className="blog-container">
                <main className="blog-main">
                    {blogPosts.map((post) => (
                        <BlogCard
                            key={post.id}
                            image={post.image}
                            day={post.day}
                            month={post.month}
                            title={post.title}
                            description={post.description}
                            categories={post.categories}
                            comments={post.comments}
                        />
                    ))}

                    {/* Pagination */}
                    <div className="pagination">
                        <button className="active">1</button>
                        <button>2</button>
                    </div>
                </main>

                <Sidebar />
            </div>
        </div>
    );
};

export default Blog;