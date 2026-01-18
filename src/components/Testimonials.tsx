"use client";

import React from 'react';

const testimonials = [
    {
        text: '"We were struggling to stand out in a crowded market. Clade developed a strategy that not only redefined our brand but also increased our customer engagement by 300%."',
        name: "John Smith",
        title: "CEO of Bright Horizons",
        image: "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67d94e795e96097a8e9962a1_Testimonial%20Client%20Image-3.svg"
    },
    {
        text: '"Working with Clade was the best decision we made. The end result wasn’t just a design—it was a game-changing experience for our business. Traffic and engagement have skyrocketed since the redesign."',
        name: "Sophia Lin",
        title: "Owner of Bloom Cafe",
        image: "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67d94e795e96097a8e9962a3_Testimonial%20Client%20Image.svg"
    },
    {
        text: '"They delivered a fully responsive and visually striking website that perfectly captured our brand. Highly recommended. The design updates have improved our customer retention significantly."',
        name: "Carlos Rivera",
        title: "Product Manager at AppSphere",
        image: "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67d95356bc7271834c56fbe3_image.svg"
    },
    {
        text: '"Working with Clade was a game-changer. The team captured our vision perfectly and delivered a website that exceeded our expectations. The process was seamless, and the results were stunning!"',
        name: "Sarah Johnson",
        title: "CEO of BrightTech Solutions",
        image: "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67d94e795e96097a8e9962a2_Testimonial%20Client%20Image-2.svg"
    }
];

const Testimonials = () => {
    return (
        <section id="Contact-form" className="section">
            <div className="w-layout-blockcontainer container w-container">
                <ul role="list" className="list" style={{ opacity: 1 }}>
                    <li>
                        <div className="banner-list-flex">
                            <div className="about-number-wrapper">
                                <p className="section-title-style">Testimonials</p>
                            </div>
                        </div>
                    </li>
                </ul>
                <div className="tesitmonial-content-wrapper">
                    {testimonials.map((t, index) => (
                        <div key={index} className="testimonial-slider-content-wrapper" style={{ opacity: 1 }}>
                            <p className="testimonial-slider-text">{t.text}</p>
                            <div className="testimonial-client-info-wrapper">
                                <img loading="lazy" src={t.image} alt="" className="testimonial-client-image" />
                                <div className="testimonial-client-details">
                                    <div className="testimonial-client-title">{t.name}</div>
                                    <div className="testimonial-client-designation">{t.title}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
