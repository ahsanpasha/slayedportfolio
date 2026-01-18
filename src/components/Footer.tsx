import Link from 'next/link';

export default function Footer() {
    return (
        <div className="footer">
            <div className="w-layout-blockcontainer container w-container">
                <ul className="list" role="list">
                    <li><p className="section-title-style">Footer</p></li>
                </ul>
            </div>
            <section className="footer-inner-wrap">
                <img alt="" className="footer-image" src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/6935633efa0ac0a51fceae64_Slayed%20(1).svg" />
                <div className="w-layout-blockcontainer container v1 w-container">
                    <div className="footer-form-wrap">
                        <div className="footer-items-wrap">
                            <ul className="footer-list v2" role="list">
                                <li className="footer-list-item"><Link className="footer-link" href="#Home">Home</Link></li>
                                <li className="footer-list-item"><Link className="footer-link" href="#About">About</Link></li>
                                <li className="footer-list-item"><Link className="footer-link" href="#Project">Project</Link></li>
                                <li className="footer-list-item"><Link className="footer-link" href="#Pricing">Pricing</Link></li>
                                <li className="footer-list-item"><Link className="footer-link" href="#Contact">Contact</Link></li>
                                <li className="footer-list-item"><Link className="footer-link" href="/404">Error Page</Link></li>
                            </ul>
                            <ul className="footer-list left v1" role="list">
                                <li className="footer-list-item"><a className="social-link-block w-inline-block" href="https://x.com" target="_blank"><img alt="" className="social-image" src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/679f4e42770cf162dc006e0e_Social%20Icons.svg" /></a></li>
                                <li className="footer-list-item"><a className="social-link-block w-inline-block" href="https://www.facebook.com" target="_blank"><img alt="" className="social-image" src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/679f4e42dc68e13121a3861b_fi_20837.svg" /></a></li>
                                <li className="footer-list-item"><a className="social-link-block w-inline-block" href="https://www.instagram.com" target="_blank"><img alt="" className="social-image" src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/679f4e4244428ac3d1bab362_Social%20Icons-1.svg" /></a></li>
                                <li className="footer-list-item"><a className="social-link-block w-inline-block" href="https://www.linkedin.com" target="_blank"><img alt="" className="social-image" src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/679f4e42a5ee1694e6a4c54c_fi_2111532.svg" /></a></li>
                            </ul>
                            <ul className="footer-list v1" role="list">
                                <li className="footer-list-item"><Link className="footer-link" href="/template-pages/style-guide">Style Guide</Link></li>
                                <li className="footer-list-item"><Link className="footer-link" href="/template-pages/license">License</Link></li>
                                <li className="footer-list-item"><Link className="footer-link" href="/401">Password</Link></li>
                                <li className="footer-list-item"><Link className="footer-link" href="/template-pages/changelog">Change Log</Link></li>
                            </ul>
                        </div>
                        <div className="form-block v1 w-form">
                            <form className="footer-block" id="email-form" name="email-form">
                                <label className="footer-block-title" htmlFor="email-3">Email Address</label>
                                <div className="footer-input-wrap">
                                    <input className="footer-input-box w-input" id="Subscribe-Email" name="email-2" placeholder="Email" required type="email" />
                                    <input className="footer-form-btn w-button" type="submit" value="Subscribe" />
                                </div>
                            </form>
                        </div>
                    </div>
                    <div className="footer-bottom-wrap">
                        <p className="footer-copy-write-text">© Copyright 2025 | Design & Developed By <a className="footer-link v1" href="https://onixtheme.com/" target="_blank">Onixtheme</a> - <Link className="footer-link v1" href="/template-pages/license">License</Link> | Powered By <a className="footer-link v1" href="https://webflow.com/" target="_blank">Webflow</a></p>
                    </div>
                </div>
            </section>
        </div>
    );
}
