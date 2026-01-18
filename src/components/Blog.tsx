"use client";

import React from 'react';
import Link from 'next/link';

const posts = [
    {
        title: "Building stronger connections through marketing, Design and strategic.",
        date: "March 5, 2025",
        readTime: "(5 min read)",
        shortText: "Dive into a treasure trove of expert insights, emerging trends, and actionable strategies designed to help.",
        href: "/blog/building-stronger-connections-through-marketing-design-and-strategic",
        image: "https://cdn.prod.website-files.com/67c5585c5cf0a3641c573642/67c558bce31dc64348d343ed_Blog%20Main%20Image-3.webp",
        srcset: "https://cdn.prod.website-files.com/67c5585c5cf0a3641c573642/67c558bce31dc64348d343ed_Blog%20Main%20Image-3-p-500.webp 500w, https://cdn.prod.website-files.com/67c5585c5cf0a3641c573642/67c558bce31dc64348d343ed_Blog%20Main%20Image-3-p-800.webp 800w, https://cdn.prod.website-files.com/67c5585c5cf0a3641c573642/67c558bce31dc64348d343ed_Blog%20Main%20Image-3-p-1080.webp 1080w, https://cdn.prod.website-files.com/67c5585c5cf0a3641c573642/67c558bce31dc64348d343ed_Blog%20Main%20Image-3.webp 1347w"
    },
    {
        title: "From ideas to impact a comprehensive guide to growing your brand.",
        date: "March 19, 2025",
        readTime: "(6 min read)",
        shortText: "From the latest design innovations to data-driven marketing tactics, our blog offers the tools and knowledge.",
        href: "/blog/from-ideas-to-impact-a-comprehensive-guide-to-growing-your-brand",
        image: "https://cdn.prod.website-files.com/67c5585c5cf0a3641c573642/67c5588ec10f7f8aca1525f8_Blog%20Main%20Image-2.webp",
        srcset: "https://cdn.prod.website-files.com/67c5585c5cf0a3641c573642/67c5588ec10f7f8aca1525f8_Blog%20Main%20Image-2-p-500.webp 500w, https://cdn.prod.website-files.com/67c5585c5cf0a3641c573642/67c5588ec10f7f8aca1525f8_Blog%20Main%20Image-2-p-800.webp 800w, https://cdn.prod.website-files.com/67c5585c5cf0a3641c573642/67c5588ec10f7f8aca1525f8_Blog%20Main%20Image-2-p-1080.webp 1080w, https://cdn.prod.website-files.com/67c5585c5cf0a3641c573642/67c5588ec10f7f8aca1525f8_Blog%20Main%20Image-2.webp 1347w"
    },
    {
        title: "Empowering brands to succeed: Insights, Trends, and strategies.",
        date: "March 12, 2025",
        readTime: "(4 min read)",
        shortText: "Whether you're looking to inspire your next campaign or refin your agency's approach, you'll find everything.",
        href: "/blog/empowering-brands-to-succeed-insights-trends-and-strategies",
        image: "https://cdn.prod.website-files.com/67c5585c5cf0a3641c573642/67c55875a027a01c6cd54ff2_Blog%20Main%20Image.webp",
        srcset: "https://cdn.prod.website-files.com/67c5585c5cf0a3641c573642/67c55875a027a01c6cd54ff2_Blog%20Main%20Image-p-500.webp 500w, https://cdn.prod.website-files.com/67c5585c5cf0a3641c573642/67c55875a027a01c6cd54ff2_Blog%20Main%20Image-p-800.webp 800w, https://cdn.prod.website-files.com/67c5585c5cf0a3641c573642/67c55875a027a01c6cd54ff2_Blog%20Main%20Image-p-1080.webp 1080w, https://cdn.prod.website-files.com/67c5585c5cf0a3641c573642/67c55875a027a01c6cd54ff2_Blog%20Main%20Image.webp 1347w"
    }
];

const Blog = () => {
    return (
        <section id="Blog" className="section">
            <div className="w-layout-blockcontainer container w-container">
                <ul role="list" className="blog-list" style={{ opacity: 1 }}>
                    <li>
                        <div className="banner-list-flex">
                            <div className="about-number-wrapper">
                                <p className="section-title-style-2">Our Blog</p>
                            </div>
                        </div>
                    </li>
                </ul>
                <div className="project-wrapper blog">
                    <div className="w-dyn-list">
                        <div role="list" className="blog-collection-list w-dyn-items">
                            {posts.map((post, index) => (
                                <div key={index} role="listitem" className="w-dyn-item">
                                    <Link href={post.href} className="blog-link-block w-inline-block">
                                        <div className="project-wrap-v2" style={{ opacity: 1 }}>
                                            <div className="project-image-wrap">
                                                <img
                                                    style={{ transform: 'translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }}
                                                    loading="lazy"
                                                    alt=""
                                                    src={post.image}
                                                    sizes="100vw"
                                                    srcSet={post.srcset}
                                                    className="blog-main-image"
                                                />
                                                <div className="cursor-box">
                                                    <img
                                                        style={{ transform: 'translate3d(0px, 0px, 0px) scale3d(0, 0, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d', willChange: 'transform' }}
                                                        loading="lazy"
                                                        alt=""
                                                        src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67ac689065ec477c92111463_cursor-arrow.svg"
                                                        className="cursor-image"
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <div className="blog-info-wrap">
                                                    <p className="read-time">{post.readTime}</p>
                                                    <p className="dot"></p>
                                                    <p className="date-text">{post.date}</p>
                                                </div>
                                                <h4 style={{ color: 'rgb(9, 8, 14)' }} className="project-title v1">{post.title}</h4>
                                                <p className="blog-short-text v1">{post.shortText}</p>
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Blog;
