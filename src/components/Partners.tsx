"use client";

import React from 'react';

const PartnerLogos = [
    "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67d950647bb6970e61700bc2_logo-10.svg",
    "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67d9506323866fe6c4b8f0b3_logo-11.svg",
    "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67d95063f7bb5856ef76eb45_Frame.svg",
    "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67d950631cbdd4211c449cb8_logo-4.svg",
    "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67d95063f77ff44d007d2ca3_Frame-1.svg",
    "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67d95063cb16eca988afc049_logo-1.svg"
];

const Partners = () => {
    return (
        <section id="Contact-V2" className="section">
            <div className="w-layout-blockcontainer container w-container">
                <ul role="list" className="list" style={{ opacity: 1 }}>
                    <li>
                        <div className="banner-list-flex">
                            <div className="about-number-wrapper">
                                <p className="section-title-style">Our Partners</p>
                            </div>
                        </div>
                    </li>
                </ul>
                <div>
                    <div className="company-logo-wrapper" style={{ transform: 'translate3d(-11.775%, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', opacity: 1, transformStyle: 'preserve-3d', willChange: 'transform' }}>
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="copmpany-wrap">
                                {PartnerLogos.map((logo, index) => (
                                    <img key={index} src={logo} loading="lazy" alt="" className="logo" />
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Partners;
