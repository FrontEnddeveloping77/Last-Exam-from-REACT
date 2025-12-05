import React from 'react';
import { Link } from 'react-router-dom';
import './SingleBlog.css';

const SingleBlog = () => {
    return (
        <>
            <div className="Blog-top">
                <h1>Blog Single</h1>
                <p>Home {'>>'} Blog Single</p>
            </div>
            <div className="blog-single-container">
                <div className="row">
                    <div className="col-left">
                        <div className="blog-content">
                            <article className="blog-post">
                                <div className="post-image">
                                    <img src="https://preview.colorlib.com/theme/hipstyle/img/blog/single_blog_1.png" alt="Blog" />
                                </div>

                                <div className="post-meta">
                                    <span className="category">Travel, Lifestyle</span>
                                    <span className="comments">03 Comments</span>
                                </div>

                                <h2 className="post-title">
                                    Second divided from form fish beast made every of seas all gathered us saying he our
                                </h2>

                                <div className="post-content">
                                    <p>
                                        MCSE boot camps have its supporters and its detractors. Some people do not understand why you should have to spend money on boot camp when you can get the MCSE study materials yourself at a fraction of the camp price. However, who has the willpower
                                    </p>
                                    <p>
                                        MCSE boot camps have its supporters and its detractors. Some people do not understand why you should have to spend money on boot camp when you can get the MCSE study materials yourself at a fraction of the camp price. However, who has the willpower to actually sit through a self-imposed MCSE training. who has the willpower to actually
                                    </p>

                                    <blockquote className="quote">
                                        MCSE boot camps have its supporters and its detractors. Some people do not understand why you should have to spend money on boot camp when you can get the MCSE study materials yourself at a fraction of the camp price. However, who has the willpower to actually sit through a self-imposed MCSE training.
                                    </blockquote>

                                    <p>
                                        MCSE boot camps have its supporters and its detractors. Some people do not understand why you should have to spend money on boot camp when you can get the MCSE study materials yourself at a fraction of the camp price. However, who has the willpower
                                    </p>
                                    <p>
                                        MCSE boot camps have its supporters and its detractors. Some people do not understand why you should have to spend money on boot camp when you can get the MCSE study materials yourself at a fraction of the camp price. However, who has the willpower to actually sit through a self-imposed MCSE training. who has the willpower to actually
                                    </p>
                                </div>

                                <div className="post-footer">
                                    <div className="likes">
                                        <span>Lily and 4 people like this</span>
                                    </div>
                                    <div className="share-icons">
                                        <Link to="#"><i className="fab fa-facebook-f"></i></Link>
                                        <Link to="#"><i className="fab fa-twitter"></i></Link>
                                        <Link to="#"><i className="fab fa-instagram"></i></Link>
                                        <Link to="#"><i className="fab fa-linkedin-in"></i></Link>
                                    </div>
                                </div>
                            </article>

                            <div className="post-navigation">
                                <div className="nav-prev">
                                    <span>Prev Post</span>
                                    <h4>Space The Final Frontier</h4>
                                </div>
                                <div className="nav-next">
                                    <span>Next Post</span>
                                    <h4>Telescopes 101</h4>
                                </div>
                            </div>

                            <div className="author-box">
                                <div className="author-image">
                                    <img src="https://preview.colorlib.com/theme/hipstyle/img/blog/author.png" alt="Author" />
                                </div>
                                <div className="author-info">
                                    <h4>Harvard Milan</h4>
                                    <p>Second divided from form fish beast made. Every of seas all gathered use saying you're, he our dominion twon Second divided from</p>
                                </div>
                            </div>

                            <div className="comments-section">
                                <h3>05 Comments</h3>

                                <div className="comment">
                                    <div className="comment-avatar">
                                        <img src="https://preview.colorlib.com/theme/hipstyle/img/comment/comment_1.png" alt="Commenter" />
                                    </div>
                                    <div className="comment-content">
                                        <div className="comment-header">
                                            <h5>Emilly Blunt</h5>
                                            <span>December 4, 2017 at 3:12 pm</span>
                                        </div>
                                        <p>Multiply sea night grass fourth day sea lesser rule open subdue female fill which them Blessed, give fill lesser bearing multiply sea night grass fourth day sea lesser</p>
                                        <Link to="#" className="reply-btn">Reply</Link>
                                    </div>
                                </div>

                                <div className="comment reply">
                                    <div className="comment-avatar">
                                        <img src="https://preview.colorlib.com/theme/hipstyle/img/comment/comment_2.png" alt="Commenter" />
                                    </div>
                                    <div className="comment-content">
                                        <div className="comment-header">
                                            <h5>Emilly Blunt</h5>
                                            <span>December 4, 2017 at 3:12 pm</span>
                                        </div>
                                        <p>Multiply sea night grass fourth day sea lesser rule open subdue female fill which them Blessed, give fill lesser bearing multiply sea night grass fourth day sea lesser</p>
                                        <Link to="#" className="reply-btn">Reply</Link>
                                    </div>
                                </div>

                                <div className="comment">
                                    <div className="comment-avatar">
                                        <img src="https://preview.colorlib.com/theme/hipstyle/img/comment/comment_3.png" alt="Commenter" />
                                    </div>
                                    <div className="comment-content">
                                        <div className="comment-header">
                                            <h5>Emilly Blunt</h5>
                                            <span>December 4, 2017 at 3:12 pm</span>
                                        </div>
                                        <p>Multiply sea night grass fourth day sea lesser rule open subdue female fill which them Blessed, give fill lesser bearing multiply sea night grass fourth day sea lesser</p>
                                        <Link to="#" className="reply-btn">Reply</Link>
                                    </div>
                                </div>
                            </div>

                            <div className="comment-form">
                                <h3>Leave a Reply</h3>
                                <form>
                                    <textarea placeholder="Write Comment"></textarea>
                                    <div className="form-row">
                                        <input type="text" placeholder="Name" />
                                        <input type="email" placeholder="Email" />
                                    </div>
                                    <input type="text" placeholder="Website" className="full-width" />
                                    <button type="submit" className="submit-btn">Send Message</button>
                                </form>
                            </div>
                        </div>
                    </div>

                    <div className="col-right">
                        <div className="sidebar">
                            <div className="widget search-widget">
                                <input type="text" placeholder="Search Keyword" />
                                <button className="search-btn">
                                    <i className="fas fa-search"></i>
                                </button>
                            </div>

                            <div className="widget category-widget">
                                <h4>Category</h4>
                                <ul>
                                    <li><Link to="#">Resaurant food <span>(37)</span></Link></li>
                                    <li><Link to="#">Travel news <span>(10)</span></Link></li>
                                    <li><Link to="#">Modern technology <span>(03)</span></Link></li>
                                    <li><Link to="#">Product <span>(11)</span></Link></li>
                                    <li><Link to="#">Inspiration <span>(21)</span></Link></li>
                                    <li><Link to="#">Health Care <span>(21)</span></Link></li>
                                </ul>
                            </div>

                            <div className="widget recent-posts-widget">
                                <h4>Recent Post</h4>

                                <div className="recent-post">
                                    <div className="post-thumb">
                                        <img src="https://preview.colorlib.com/theme/hipstyle/img/post/post_1.png" alt="Post" />
                                    </div>
                                    <div className="post-info">
                                        <Link to="#">From life was you fish...</Link>
                                        <span>January 12, 2019</span>
                                    </div>
                                </div>

                                <div className="recent-post">
                                    <div className="post-thumb">
                                        <img src="https://preview.colorlib.com/theme/hipstyle/img/post/post_2.png" alt="Post" />
                                    </div>
                                    <div className="post-info">
                                        <Link to="#">The Amazing Hubble</Link>
                                        <span>02 Hours ago</span>
                                    </div>
                                </div>n

                                <div className="recent-post">
                                    <div className="post-thumb">
                                        <img src="https://preview.colorlib.com/theme/hipstyle/img/post/post_3.png" alt="Post" />
                                    </div>
                                    <div className="post-info">
                                        <Link to="#">Astronomy Or Astrology</Link>
                                        <span>03 Hours ago</span>
                                    </div>
                                </div>

                                <div className="recent-post">
                                    <div className="post-thumb">
                                        <img src="https://preview.colorlib.com/theme/hipstyle/img/post/post_4.png" alt="Post" />
                                    </div>
                                    <div className="post-info">
                                        <Link to="#">Asteroids telescope</Link>
                                        <span>01 Hours ago</span>
                                    </div>
                                </div>
                            </div>

                            <div className="widget tags-widget">
                                <h4>Tag Clouds</h4>
                                <div className="tags">
                                    <Link to="#">project</Link>
                                    <Link to="#">love</Link>
                                    <Link to="#">technology</Link>
                                    <Link to="#">travel</Link>
                                    <Link to="#">restaurant</Link>
                                    <Link to="#">life style</Link>
                                    <Link to="#">design</Link>
                                    <Link to="#">illustration</Link>
                                </div>
                            </div>

                            <div className="widget instagram-widget">
                                <h4>Instagram Feeds</h4>
                                <div className="instagram-grid">
                                    <Link to="#"><img src="https://preview.colorlib.com/theme/hipstyle/img/post/post_5.png" alt="Instagram" /></Link>
                                    <Link to="#"><img src="https://preview.colorlib.com/theme/hipstyle/img/post/post_6.png" alt="Instagram" /></Link>
                                    <Link to="#"><img src="https://preview.colorlib.com/theme/hipstyle/img/post/post_7.png" alt="Instagram" /></Link>
                                    <Link to="#"><img src="https://preview.colorlib.com/theme/hipstyle/img/post/post_8.png" alt="Instagram" /></Link>
                                    <Link to="#"><img src="https://preview.colorlib.com/theme/hipstyle/img/post/post_9.png" alt="Instagram" /></Link>
                                    <Link to="#"><img src="https://preview.colorlib.com/theme/hipstyle/img/post/post_10.png" alt="Instagram" /></Link>
                                </div>
                            </div>

                            <div className="widget newsletter-widget">
                                <h4>Newsletter</h4>
                                <input type="email" placeholder="Your email" />
                                <button className="subscribe-btn">Subscribe</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SingleBlog;
