export default function Services() {
    const services = [
        { title: "Brand Design", url: "https://www.behance.net/" },
        { title: "Motion Design", url: "https://dribbble.com/" },
        { title: "Product Design", url: "https://www.behance.net/" },
        { title: "App Design", url: "https://dribbble.com/" },
        { title: "3d Design", url: "https://www.behance.net/" },
    ];

    return (
        <section className="section" id="Service">
            <div className="w-layout-blockcontainer container w-container">
                <ul className="list" role="list">
                    <li>
                        <div className="banner-list-flex v1">
                            <div className="service-left-block">
                                <p className="section-title-style">Services</p>
                                <a className="primary-btn-wrap navber w-inline-block" href="#Contact">
                                    <div className="text-wrap">
                                        <div className="button-text">Lets Connact</div>
                                        <div className="button-text">Lets Connact</div>
                                    </div>
                                    <div className="icon-wrapper">
                                        <img alt="" className="arrow-01" src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67988202770fafd43db61996_arrow-right.svg" />
                                        <img alt="" className="arrow-01" src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67988202770fafd43db61996_arrow-right.svg" />
                                    </div>
                                </a>
                            </div>
                            <div>
                                {services.map((service, index) => (
                                    <a key={index} className="service-item-wrap w-inline-block" href={service.url} target="_blank">
                                        <h3 className="service-title">{service.title}</h3>
                                        <div className="service-line">
                                            <div className="inner-service-line"></div>
                                        </div>
                                        <div className="service-icon-box">
                                            <img alt="" className="sevice-icon" src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67aae8425be132db7bf70766_arrow-right-primary.svg" />
                                            <img alt="" className="sevice-icon" src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67aae85ef2cf0ebd6584d088_arrow-right.svg" />
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </li>
                </ul>
            </div>
        </section>
    );
}
