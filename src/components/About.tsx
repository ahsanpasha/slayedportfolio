"use client";

import React from 'react';

const About = () => {
    return (
        <section id="about" className="section">
            <div className="w-layout-blockcontainer container w-container">
                <ul role="list" className="list" style={{ opacity: 1, transform: 'translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }}>
                    <li>
                        <div className="banner-list-flex">
                            <div className="about-number-wrapper">
                                <p className="section-title-style">Our Story</p>
                                <div className="number-counter-wrapper">
                                    <div className="number-wrap" style={{ opacity: 1 }}>
                                        <h2>750<span className="primary-color">+</span></h2>
                                        <p>Projects complete</p>
                                    </div>
                                    <div className="number-wrap" style={{ opacity: 1 }}>
                                        <h2>12<span className="primary-color">+</span></h2>
                                        <p>Years of experience</p>
                                    </div>
                                    <div className="number-wrap" style={{ opacity: 1 }}>
                                        <h2>560<span className="primary-color">+</span></h2>
                                        <p>Happy clients</p>
                                    </div>
                                </div>
                            </div>
                            <p style={{ opacity: 1, transform: 'translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }} className="banner-list-text">
                                Welcome to Splayd, where creativity meets technology to deliver digital solutions that elevate your brand. We specialize in crafting user-centered experiences that not only look great but also deliver measurable business success. We believe every brand has a story to tell, and our mission is to help you share it in the most impactful way possible. By combining our expertise in design.<br /><br />
                                Our team thrives on collaboration. We work closely with clients to deeply understand their vision, goals, and challenges, ensuring that every solution we deliver is aligned with their unique needs. Whether you need a sleek, modern website, a complex app, or a complete.
                            </p>
                        </div>
                    </li>
                </ul>
            </div>
        </section>
    );
};

export default About;
