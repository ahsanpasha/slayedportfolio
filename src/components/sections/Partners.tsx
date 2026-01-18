export default function Partners() {
    const logos = [
        "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67d950647bb6970e61700bc2_logo-10.svg",
        "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67d9506323866fe6c4b8f0b3_logo-11.svg",
        "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67d95063f7bb5856ef76eb45_Frame.svg",
        "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67d950631cbdd4211c449cb8_logo-4.svg",
        "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67d95063f77ff44d007d2ca3_Frame-1.svg",
        "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67d95063cb16eca988afc049_logo-1.svg",
    ];

    return (
        <section className="section" id="Contact-V2">
            <div className="w-layout-blockcontainer container w-container">
                <ul className="list" role="list">
                    <li>
                        <div className="banner-list-flex">
                            <div className="about-number-wrapper">
                                <p className="section-title-style">Our Partners</p>
                            </div>
                        </div>
                    </li>
                </ul>
                <div>
                    <div className="company-logo-wrapper" style={{ opacity: 1 }}>
                        <div className="copmpany-wrap">
                            {logos.map((logo, index) => (
                                <img key={index} alt="" className="logo" src={logo} />
                            ))}
                        </div>
                        {/* The Webflow site seems to have duplicate rows for an infinite scroll effect, we can simplify or repeat */}
                        <div className="copmpany-wrap">
                            {logos.map((logo, index) => (
                                <img key={`dup-${index}`} alt="" className="logo" src={logo} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
