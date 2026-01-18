"use client";

import React from 'react';

const Hero = () => {
    return (
        <section className="section bnner">
            <div className="w-layout-blockcontainer container w-container">
                <div>
                    <div className="animation-wrap">
                        <h1 style={{ transform: 'translate3d(0px, 0%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }}>Let’s create<br /></h1>
                    </div>
                    <div className="animation-wrap v1">
                        <h1 style={{ transform: 'translate3d(0px, 0%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }}>digital design.</h1>
                    </div>
                </div>
                <ul role="list" className="list banner" style={{ opacity: 1, transform: 'translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }}>
                    <li>
                        <div className="banner-list-flex">
                            <p className="section-title-style">Digital Agency</p>
                            <p className="banner-list-text">Transform your brand’s digital presence with cutting-edge designs that not only look stunning but also create lasting impressions and drive meaningful engagement.</p>
                        </div>
                    </li>
                </ul>
                <div className="banner-image-wrap">
                    <img
                        src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/679f3de72097179da1b2f0d6_banner-image.webp"
                        alt=""
                        style={{ transform: 'translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }}
                        sizes="(max-width: 767px) 100vw, (max-width: 991px) 727.9921875px, 939.984375px"
                        loading="eager"
                        srcSet="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/679f3de72097179da1b2f0d6_banner-image-p-500.webp 500w, https://cdn.prod.website-files.com/679483819d9e3571bda6479b/679f3de72097179da1b2f0d6_banner-image-p-800.webp 800w, https://cdn.prod.website-files.com/679483819d9e3571bda6479b/679f3de72097179da1b2f0d6_banner-image-p-1080.webp 1080w, https://cdn.prod.website-files.com/679483819d9e3571bda6479b/679f3de72097179da1b2f0d6_banner-image-p-1600.webp 1600w, https://cdn.prod.website-files.com/679483819d9e3571bda6479b/679f3de72097179da1b2f0d6_banner-image-p-2000.webp 2000w, https://cdn.prod.website-files.com/679483819d9e3571bda6479b/679f3de72097179da1b2f0d6_banner-image-p-2600.webp 2600w, https://cdn.prod.website-files.com/679483819d9e3571bda6479b/679f3de72097179da1b2f0d6_banner-image.webp 2760w"
                    />
                </div>
            </div>
        </section>
    );
};

export default Hero;
