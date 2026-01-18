"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div id="Home" className="page-wrapper">
      <div className="navbar" style={{ opacity: 1, transform: 'translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }}>
        <div className="navbar-no-shadow-container w-nav" role="banner">
          <div className="container">
            <div className="navbar-wrapper">
              <div className="navber-wrap">
                <Link href="/" className="navbar-brand w-nav-brand">
                  <img
                    src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/6935633e2c49ab4956d267d1_Slayed.svg"
                    loading="lazy"
                    alt=""
                    className="image"
                  />
                </Link>
              </div>
              <nav role="navigation" className={`nav-menu-wrapper w-nav-menu ${isOpen ? 'w--open' : ''}`}>
                <div className="navber-wrapper">
                  <ul role="list" className="nav-menu w-list-unstyled">
                    <li>
                      <Link href="#Home" className="nav-link">Home</Link>
                      <div className="line" style={{ transform: 'translate3d(0px, 0px, 0px) scale3d(0, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }}></div>
                    </li>
                    <li>
                      <Link href="#about" className="nav-link">About</Link>
                      <div className="line" style={{ transform: 'translate3d(0px, 0px, 0px) scale3d(0, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }}></div>
                    </li>
                    <li>
                      <Link href="#Project" className="nav-link">Project</Link>
                      <div className="line" style={{ transform: 'translate3d(0px, 0px, 0px) scale3d(0, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }}></div>
                    </li>
                    <li>
                      <Link href="#Service" className="nav-link">Services</Link>
                      <div className="line" style={{ transform: 'translate3d(0px, 0px, 0px) scale3d(0, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }}></div>
                    </li>
                    <li>
                      <Link href="#Pricing" className="nav-link">Pricing</Link>
                      <div className="line" style={{ transform: 'translate3d(0px, 0px, 0px) scale3d(0, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }}></div>
                    </li>
                    <li>
                      <Link href="#Blog" className="nav-link">Blog</Link>
                      <div className="line" style={{ transform: 'translate3d(0px, 0px, 0px) scale3d(0, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }}></div>
                    </li>
                  </ul>
                </div>
              </nav>
              <div className="navber-menu-wrap">
                <Link href="#Contact" className="primary-btn-wrap navber w-inline-block">
                  <div className="text-wrap">
                    <div className="button-text" style={{ transform: 'translate3d(0px, 0%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }}>Let’s Contact</div>
                    <div className="button-text" style={{ transform: 'translate3d(0px, 0%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }}>Let’s Contact</div>
                  </div>
                  <div className="icon-wrapper">
                    <img loading="lazy" src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67988202770fafd43db61996_arrow-right.svg" alt="" className="arrow-01" style={{ transform: 'translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }} />
                    <img loading="lazy" src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67988202770fafd43db61996_arrow-right.svg" alt="" className="arrow-01" style={{ transform: 'translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d' }} />
                  </div>
                </Link>
                <div className="menu-button w-nav-button" onClick={() => setIsOpen(!isOpen)} role="button" tabIndex={0} aria-label="menu" aria-expanded={isOpen}>
                  <div data-is-ix2-target="1" data-animation-type="lottie" style={{ width: '40px', height: '40px' }}>
                    {/* Placeholder for Lottie Animation */}
                    <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
                      <g transform="matrix(1,0,0,1,200,200)">
                        <path d="M-106,-86 L96,-86" stroke="currentColor" strokeWidth="33" strokeLinecap="round" />
                        <path d="M-106,0 L96,0" stroke="currentColor" strokeWidth="33" strokeLinecap="round" />
                        <path d="M-106,86 L96,86" stroke="currentColor" strokeWidth="33" strokeLinecap="round" />
                      </g>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
