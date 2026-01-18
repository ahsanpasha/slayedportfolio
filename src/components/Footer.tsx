"use client";

import React from 'react';
import Link from 'next/link';

const Footer = () => {
    return (
        <div className="footer">
            <div className="w-layout-blockcontainer container w-container">
                <ul role="list" className="list" style={{ opacity: 1 }}>
                    <li><p className="section-title-style">Footer</p></li>
                </ul>
            </div>
            <section className="footer-inner-wrap">
                <img
                    src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/6935633efa0ac0a51fceae64_Slayed%20(1).svg"
                    loading="lazy"
                    alt=""
                    className="footer-image"
                    style={{ opacity: 1 }}
                />
                <div className="w-layout-blockcontainer container v1 w-container">
                    <div className="footer-form-wrap" style={{ opacity: 1 }}>
                        <div className="footer-items-wrap">
                            <ul role="list" className="footer-list v2" style={{ opacity: 1 }}>
                                <li className="footer-list-item"><Link href="#Home" className="footer-link">Home</Link></li>
                                <li className="footer-list-item"><Link href="#about" className="footer-link">About</Link></li>
                                <li className="footer-list-item"><Link href="#Project" className="footer-link">Project</Link></li>
                                <li className="footer-list-item"><Link href="#Pricing" className="footer-link">Pricing</Link></li>
                                <li className="footer-list-item"><Link href="#Contact" className="footer-link">Contact</Link></li>
                                <li className="footer-list-item"><Link href="/404" className="footer-link">Error Page</Link></li>
                            </ul>
                            <ul role="list" className="footer-list left v1" style={{ opacity: 1 }}>
                                <li className="footer-list-item">
                                    <a href="https://x.com" className="social-link-block w-inline-block">
                                        <img src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/679f4e42770cf162dc006e0e_Social%20Icons.svg" loading="lazy" alt="" className="social-image" />
                                    </a>
                                </li>
                                <li className="footer-list-item">
                                    <a href="https://www.facebook.com" className="social-link-block w-inline-block">
                                        <img src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/679f4e42dc68e13121a3861b_fi_20837.svg" loading="lazy" alt="" className="social-image" />
                                    </a>
                                </li>
                                <li className="footer-list-item">
                                    <a href="https://www.instagram.com" className="social-link-block w-inline-block">
                                        <img src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/679f4e4244428ac3d1bab362_Social%20Icons-1.svg" loading="lazy" alt="" className="social-image" />
                                    </a>
                                </li>
                                <li className="footer-list-item">
                                    <a href="https://www.linkedin.com" className="social-link-block w-inline-block">
                                        <img src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/679f4e42a5ee1694e6a4c54c_fi_2111532.svg" loading="lazy" alt="" className="social-image" />
                                    </a>
                                </li>
                            </ul>
                            <ul role="list" className="footer-list v1" style={{ opacity: 1 }}>
                                <li className="footer-list-item"><Link href="/template-pages/style-guide" className="footer-link">Style Guide</Link></li>
                                <li className="footer-list-item"><Link href="/template-pages/license" className="footer-link">License</Link></li>
                                <li className="footer-list-item"><Link href="/401" className="footer-link">Password</Link></li>
                                <li className="footer-list-item"><Link href="/template-pages/changelog" className="footer-link">Change Log</Link></li>
                            </ul>
                        </div>
                        <div className="form-block v1 w-form">
                            <form id="email-form" name="email-form" className="footer-block">
                                <label htmlFor="Subscribe-Email" className="footer-block-title">Email Address</label>
                                <div className="footer-input-wrap">
                                    <input className="footer-input-box w-input" maxLength={256} name="email-2" placeholder="Email" type="email" id="Subscribe-Email" required />
                                    <input type="submit" data-wait="Please wait..." className="footer-form-btn w-button" value="Subscribe" />
                                </div>
                            </form>
                        </div>
                    </div>
                    <div className="footer-bottom-wrap">
                        <p className="footer-copy-write-text" style={{ opacity: 1 }}>
                            © Copyright 2025 | Design & Developed By <a href="https://onixtheme.com/" target="_blank" className="footer-link v1" rel="noreferrer">Onixtheme</a> - <a href="/template-pages/license" className="footer-link v1 text-white">License</a> | Powered By <a href="https://webflow.com/" target="_blank" className="footer-link v1" rel="noreferrer">Webflow</a>
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Footer;
