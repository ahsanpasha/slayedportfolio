export default function Pricing() {
    const plans = [
        {
            name: "Basic Plan",
            price: "$1,500",
            features: [
                "Up to 3 design screens/pages",
                "Basic branding (logo & color palette)",
                "Responsive design",
                "1 round of revisions",
                "Delivery in 7-10 business days"
            ]
        },
        {
            name: "Professional",
            price: "$4,500",
            features: [
                "Up to 10 design screens/pages",
                "Advanced branding package",
                "Fully responsive design",
                "Basic animations/interactions",
                "Delivery in 2-3 weeks"
            ]
        },
        {
            name: "Enterprise",
            price: "$9,000",
            features: [
                "Unlimited design screens/pages",
                "Full branding package (logo, guidelines, assets)",
                "Custom animations & interactions",
                "Design system creation",
                "Delivery timeline tailored to project scope"
            ]
        }
    ];

    return (
        <section className="section" id="Pricing">
            <div className="w-layout-blockcontainer container w-container">
                <ul className="list" role="list">
                    <li>
                        <div className="banner-list-flex">
                            <div className="about-number-wrapper">
                                <p className="section-title-style">Our Pricing</p>
                            </div>
                        </div>
                    </li>
                </ul>
                <div className="pricing-wrapper">
                    {plans.map((plan, index) => (
                        <div key={index} className="pricing-wrap">
                            <h4 className="pricing-name">{plan.name}</h4>
                            <div className="pricing-inner-wrap">
                                <div>
                                    <h3>{plan.price} <span className="text-span">/ Month</span></h3>
                                    <div className="line v1"></div>
                                    <p>Included</p>
                                    <ul className="pricing-list" role="list">
                                        {plan.features.map((feature, fIndex) => (
                                            <li key={fIndex} className="list-item">
                                                <img alt="" className="list-icon" src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a1f2b18acfd2fc8b02535d_list%20icon.svg" />
                                                <p className="paragraph">{feature}</p>
                                            </li>
                                        ))}
                                    </ul>
                                    <a className="pricing-btn w-button" href="#Contact">Start Now</a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
