import Link from 'next/link';

export default function Navbar() {
    return (
        <div className="navbar" data-w-id="4ee1c7c7-ccc0-8ece-ce20-e04073e44387">
            <div className="navbar-no-shadow-container w-nav" data-animation="default" data-collapse="medium" data-duration="400" data-easing="ease" data-easing2="ease" role="banner">
                <div className="container">
                    <div className="navbar-wrapper">
                        <div className="navber-wrap">
                            <Link href="/" className="navbar-brand w-nav-brand">
                                <img alt="Slayed" className="image" src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/6935633e2c49ab4956d267d1_Slayed.svg" />
                            </Link>
                        </div>
                        <nav className="nav-menu-wrapper w-nav-menu" role="navigation">
                            <div className="navber-wrapper">
                                <ul className="nav-menu w-list-unstyled" role="list">
                                    <li>
                                        <Link href="#Home" className="nav-link">Home</Link>
                                        <div className="line"></div>
                                    </li>
                                    <li>
                                        <Link href="#About" className="nav-link">About</Link>
                                        <div className="line"></div>
                                    </li>
                                    <li>
                                        <Link href="#Project" className="nav-link">Project</Link>
                                        <div className="line"></div>
                                    </li>
                                    <li>
                                        <Link href="#Service" className="nav-link">Services</Link>
                                        <div className="line"></div>
                                    </li>
                                    <li>
                                        <Link href="#Pricing" className="nav-link">Pricing</Link>
                                        <div className="line"></div>
                                    </li>
                                    <li>
                                        <Link href="#Blog" className="nav-link">Blog</Link>
                                        <div className="line"></div>
                                    </li>
                                </ul>
                            </div>
                        </nav>
                        <div className="navber-menu-wrap">
                            <Link className="primary-btn-wrap navber w-inline-block" href="#Contact">
                                <div className="text-wrap">
                                    <div className="button-text">Let&apos;s Contact</div>
                                    <div className="button-text">Let&apos;s Contact</div>
                                </div>
                                <div className="icon-wrapper">
                                    <img alt="" className="arrow-01" src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67988202770fafd43db61996_arrow-right.svg" />
                                    <img alt="" className="arrow-01" src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67988202770fafd43db61996_arrow-right.svg" />
                                </div>
                            </Link>
                            <div className="menu-button w-nav-button">
                                <div className="w-icon-nav-menu"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
