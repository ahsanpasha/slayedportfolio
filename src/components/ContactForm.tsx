"use client";

import React from 'react';

const ContactForm = () => {
    return (
        <section id="Contact" className="section">
            <div className="w-layout-blockcontainer container w-container">
                <ul role="list" className="list" style={{ opacity: 1 }}>
                    <li>
                        <div className="banner-list-flex">
                            <div className="about-number-wrapper">
                                <p className="section-title-style">Contact Us</p>
                            </div>
                        </div>
                    </li>
                </ul>
                <div>
                    <div className="contact-form-block w-form">
                        <form id="wf-form-Contact-Form" name="wf-form-Contact-Form" data-name="Contact Form" method="get" className="form" aria-label="Contact Form">
                            <div className="input-box-wrap" style={{ opacity: 1 }}>
                                <label htmlFor="First-Name" className="field-label">First Name</label>
                                <input className="contact-input w-input" maxLength={256} name="First-Name" data-name="First Name" placeholder="First Name" type="text" id="First-Name" required />
                            </div>
                            <div className="input-box-wrap" style={{ opacity: 1 }}>
                                <label htmlFor="Last-Name" className="field-label">Last Name</label>
                                <input className="contact-input w-input" maxLength={256} name="Last-Name" data-name="Last Name" placeholder="Last Name" type="text" id="Last-Name" />
                            </div>
                            <div className="input-box-wrap" style={{ opacity: 1 }}>
                                <label htmlFor="Phone-Number" className="field-label">Phone</label>
                                <input className="contact-input w-input" maxLength={256} name="Phone-Number" data-name="Phone Number" placeholder="Phone Number" type="tel" id="Phone-Number" required />
                            </div>
                            <div className="input-box-wrap" style={{ opacity: 1 }}>
                                <label htmlFor="Email-Address" className="field-label">Email</label>
                                <input className="contact-input w-input" maxLength={256} name="Email" data-name="Email" placeholder="Email Address" type="email" id="Email-Address" required />
                            </div>
                            <div id="w-node-_072c5ecb-19ac-9429-6570-e4d169b84047-bda647a5" className="input-box-wrap" style={{ opacity: 1 }}>
                                <label htmlFor="Message" className="field-label">Message</label>
                                <textarea id="Message" name="Message" maxLength={5000} data-name="Message" placeholder="Message" required className="contact-input textarea w-input"></textarea>
                            </div>
                            <div id="w-node-be021c45-b5a0-9ae8-c0b0-18353202fb0e-bda647a5" style={{ opacity: 1 }} className="contact-button-wrap">
                                <input type="submit" data-wait="Please wait..." className="contact-btn w-button" value="Send Message" style={{ display: 'none' }} />
                                <a href="#Contact" className="primary-btn-wrap navber w-inline-block">
                                    <div className="text-wrap">
                                        <div style={{ transform: 'translate3d(0px, 0%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }} className="button-text">Send Message</div>
                                        <div style={{ transform: 'translate3d(0px, 0%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }} className="button-text">Send Message</div>
                                    </div>
                                    <div className="icon-wrapper">
                                        <img style={{ transform: 'translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }} loading="lazy" alt="" src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67988202770fafd43db61996_arrow-right.svg" className="arrow-01" />
                                        <img style={{ transform: 'translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }} loading="lazy" alt="" src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67988202770fafd43db61996_arrow-right.svg" className="arrow-01" />
                                    </div>
                                </a>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactForm;
