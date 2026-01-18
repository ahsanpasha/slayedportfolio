"use client";

import React from 'react';
import Link from 'next/link';

const services = [
    { title: "Brand Design", link: "#" },
    { title: "Motion Design", link: "#" },
    { title: "Product Design", link: "#" },
    { title: "App Design", link: "#" },
    { title: "3d Design", link: "#" },
];

const Services = () => {
    return (
        <section id="Service" className="section">
            <div className="w-layout-blockcontainer container w-container">
                <ul role="list" className="list" style={{ opacity: 1 }}>
                    <li>
                        <div className="banner-list-flex v1">
                            <div className="service-left-block">
                                <p className="section-title-style">Services</p>
                                <Link
                                    href="#Contact"
                                    className="primary-btn-wrap navber w-inline-block"
                                    style={{ opacity: 1 }}
                                >
                                    <div className="text-wrap">
                                        <div className="button-text" style={{ transform: 'translate3d(0px, 0%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }}>Lets Connact</div>
                                        <div className="button-text" style={{ transform: 'translate3d(0px, 0%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }}>Lets Connact</div>
                                    </div>
                                    <div className="icon-wrapper">
                                        <img loading="lazy" src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67988202770fafd43db61996_arrow-right.svg" alt="" className="arrow-01" style={{ transform: 'translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }} />
                                        <img loading="lazy" src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67988202770fafd43db61996_arrow-right.svg" alt="" className="arrow-01" style={{ transform: 'translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }} />
                                    </div>
                                </Link>
                            </div>
                            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                                {[
                                    { title: "Brand Design", href: "https://www.behance.net/" },
                                    { title: "Motion Design", href: "https://dribbble.com/" },
                                    { title: "Product Design", href: "https://www.behance.net/" },
                                    { title: "App Design", href: "https://dribbble.com/" },
                                    { title: "3d Design", href: "https://www.behance.net/" },
                                ].map((service, index) => (
                                    <a key={index} href={service.href} target="_blank" className="service-item-wrap w-inline-block" style={{ opacity: 1 }}>
                                        <h3 className="service-title" style={{ color: 'rgb(9, 8, 14)' }}>{service.title}</h3>
                                        <div className="service-line">
                                            <div className="inner-service-line" style={{ transform: 'translate3d(0px, 0px, 0px) scale3d(0, 0, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }}></div>
                                        </div>
                                        <div className="service-icon-box">
                                            <img src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67aae8425be132db7bf70766_arrow-right-primary.svg" loading="lazy" alt="" className="sevice-icon" style={{ transform: 'translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }} />
                                            <img src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67aae85ef2cf0ebd6584d088_arrow-right.svg" loading="lazy" alt="" className="sevice-icon" style={{ transform: 'translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }} />
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </li>
                </ul>
            </div>
        </section>
    );
};

export default Services;
