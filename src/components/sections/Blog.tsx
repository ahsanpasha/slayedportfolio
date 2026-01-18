export default function Blog() {
    const posts = [
        {
            readTime: "5 min read",
            date: "March 5, 2025",
            title: "Building stronger connections through marketing, Design and strategic.",
            shortText: "Dive into a treasure trove of expert insights, emerging trends, and actionable strategies designed to help.",
            image: "https://cdn.prod.website-files.com/67c5585c5cf0a3641c573642/67c558bce31dc64348d343ed_Blog%20Main%20Image-3.webp"
        },
        {
            readTime: "6 min read",
            date: "March 19, 2025",
            title: "From ideas to impact a comprehensive guide to growing your brand.",
            shortText: "From the latest design innovations to data-driven marketing tactics, our blog offers the tools and knowledge.",
            image: "https://cdn.prod.website-files.com/67c5585c5cf0a3641c573642/67c5588ec10f7f8aca1525f8_Blog%20Main%20Image-2.webp"
        },
        {
            readTime: "4 min read",
            date: "March 12, 2025",
            title: "Empowering brands to succeed: Insights, Trends, and strategies.",
            shortText: "Whether you're looking to inspire your next campaign or refin your agency's approach, you'll find everything.",
            image: "https://cdn.prod.website-files.com/67c5585c5cf0a3641c573642/67c55875a027a01c6cd54ff2_Blog%20Main%20Image.webp"
        }
    ];

    return (
        <section className="section" id="Blog">
            <div className="w-layout-blockcontainer container w-container">
                <ul className="blog-list" role="list">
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
                        <div className="blog-collection-list w-dyn-items" role="list">
                            {posts.map((post, index) => (
                                <div key={index} className="w-dyn-item" role="listitem">
                                    <a className="blog-link-block w-inline-block" href="#">
                                        <div className="project-wrap-v2">
                                            <div className="project-image-wrap">
                                                <img alt="" className="blog-main-image" src={post.image} />
                                                <div className="cursor-box">
                                                    <img alt="" className="cursor-image" src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67ac689065ec477c92111463_cursor-arrow.svg" />
                                                </div>
                                            </div>
                                            <div>
                                                <div className="blog-info-wrap">
                                                    <p className="read-time">({post.readTime})</p>
                                                    <p className="dot"></p>
                                                    <p className="date-text">{post.date}</p>
                                                </div>
                                                <h4 className="project-title v1" style={{ color: "rgb(9, 8, 14)" }}>{post.title}</h4>
                                                <p className="blog-short-text v1">{post.shortText}</p>
                                            </div>
                                        </div>
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
