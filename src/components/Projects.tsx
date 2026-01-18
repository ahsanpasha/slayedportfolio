"use client";

import React from 'react';
import Link from 'next/link';

const projects = [
    {
        id: "01",
        title: "Interax Website",
        tag: "Agency design, Website, Development",
        href: "https://www.behance.net/",
        image: "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a09c871b233de5389fa8ea_project-1.jpg",
        srcset: "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a09c871b233de5389fa8ea_project-1-p-500.jpg 500w, https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a09c871b233de5389fa8ea_project-1-p-800.jpg 800w, https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a09c871b233de5389fa8ea_project-1-p-1080.jpg 1080w, https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a09c871b233de5389fa8ea_project-1.jpg 1364w"
    },
    {
        id: "02",
        title: "Cometsuite Webapp",
        tag: "UI/UX, Product, Development",
        href: "https://www.behance.net/",
        image: "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a0759df2aa5793bf310ca9_project-2.webp",
        srcset: "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a0759df2aa5793bf310ca9_project-2-p-500.webp 500w, https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a0759df2aa5793bf310ca9_project-2-p-800.webp 800w, https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a0759df2aa5793bf310ca9_project-2-p-1080.webp 1080w, https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a0759df2aa5793bf310ca9_project-2-p-1600.webp 1600w, https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a0759df2aa5793bf310ca9_project-2-p-2000.webp 2000w, https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a0759df2aa5793bf310ca9_project-2.webp 2046w"
    },
    {
        id: "03",
        title: "Splayd Mobile",
        tag: "Branding, Art Director",
        href: "https://www.behance.net/",
        image: "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a0759db035a03bc663483e_project-3.webp",
        srcset: "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a0759db035a03bc663483e_project-3-p-500.webp 500w, https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a0759db035a03bc663483e_project-3-p-800.webp 800w, https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a0759db035a03bc663483e_project-3-p-1080.webp 1080w, https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a0759db035a03bc663483e_project-3-p-1600.webp 1600w, https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a0759db035a03bc663483e_project-3-p-2000.webp 2000w, https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a0759db035a03bc663483e_project-3.webp 2046w"
    },
    {
        id: "04",
        title: "Pinto-nix Design",
        tag: "UX Specialist, Brand, Logo",
        href: "https://www.behance.net/",
        image: "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a0759c28ce3d7d932771cb_project-4.webp",
        srcset: "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a0759c28ce3d7d932771cb_project-4-p-500.webp 500w, https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a0759c28ce3d7d932771cb_project-4-p-800.webp 800w, https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a0759c28ce3d7d932771cb_project-4-p-1080.webp 1080w, https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a0759c28ce3d7d932771cb_project-4-p-1600.webp 1600w, https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a0759c28ce3d7d932771cb_project-4-p-2000.webp 2000w, https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a0759c28ce3d7d932771cb_project-4.webp 2046w"
    }
];

const Projects = () => {
    return (
        <section id="Project" className="section">
            <div className="w-layout-blockcontainer container w-container">
                <ul role="list" className="list" style={{ opacity: 1 }}>
                    <li>
                        <div className="banner-list-flex">
                            <div className="about-number-wrapper">
                                <p className="section-title-style">Projects</p>
                            </div>
                        </div>
                    </li>
                </ul>
                <div className="project-wrapper">
                    {projects.map((project, index) => (
                        <a key={index} href={project.href} target="_blank" className="project-wrap w-inline-block" style={{ opacity: 1 }}>
                            <div className="project-image-wrap">
                                <img
                                    src={project.image}
                                    loading="lazy"
                                    sizes="(max-width: 767px) 100vw, (max-width: 991px) 727.9921875px, 939.9921875px"
                                    srcSet={project.srcset}
                                    alt={project.title}
                                />
                                <div className="cursor-box">
                                    <img
                                        src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67ac689065ec477c92111463_cursor-arrow.svg"
                                        loading="lazy"
                                        style={{ transform: 'translate3d(0px, 0px, 0px) scale3d(0, 0, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d', willChange: 'transform' }}
                                        alt=""
                                        className="cursor-image"
                                    />
                                </div>
                            </div>
                            <div>
                                <p className="project-number">{project.id}</p>
                                <h5 className="project-title">{project.title}</h5>
                                <p className="project-tag">{project.tag}</p>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
