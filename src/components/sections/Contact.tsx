export default function Contact() {
    return (
        <section className="section" id="Contact">
            <div className="w-layout-blockcontainer container w-container">
                <ul className="list" role="list">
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
                        <form className="form" id="wf-form-Contact-Form" name="wf-form-Contact-Form">
                            <div className="input-box-wrap">
                                <label className="field-label" htmlFor="First-Name">First Name</label>
                                <input className="contact-input w-input" id="First-Name" name="First-Name" placeholder="First Name" required type="text" />
                            </div>
                            <div className="input-box-wrap">
                                <label className="field-label" htmlFor="Last-Name">Last Name</label>
                                <input className="contact-input w-input" id="Last-Name" name="Last-Name" placeholder="Last Name" type="text" />
                            </div>
                            <div className="input-box-wrap">
                                <label className="field-label" htmlFor="Phone-Number">Phone</label>
                                <input className="contact-input w-input" id="Phone-Number" name="Phone-Number" placeholder="Phone Number" required type="tel" />
                            </div>
                            <div className="input-box-wrap">
                                <label className="field-label" htmlFor="Email-Address">Email</label>
                                <input className="contact-input w-input" id="Email-Address" name="Email" placeholder="Email Address" required type="email" />
                            </div>
                            <div className="input-box-wrap" id="w-node-_072c5ecb-19ac-9429-6570-e4d169b84047-bda647a5">
                                <label className="field-label" htmlFor="Message">Message</label>
                                <textarea className="contact-input textarea w-input" id="Message" name="Message" placeholder="Message" required></textarea>
                            </div>
                            <div className="contact-button-wrap" id="w-node-be021c45-b5a0-9ae8-c0b0-18353202fb0e-bda647a5" style={{ opacity: 1 }}>
                                <input className="contact-btn w-button" style={{ position: 'relative', opacity: 1, zIndex: 1 }} type="submit" value="Send Message" />
                                <a className="primary-btn-wrap navber w-inline-block" href="#" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
                                    <div className="text-wrap">
                                        <div className="button-text">Send Message</div>
                                    </div>
                                    <div className="icon-wrapper">
                                        <img alt="" className="arrow-01" src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67988202770fafd43db61996_arrow-right.svg" />
                                    </div>
                                </a>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
