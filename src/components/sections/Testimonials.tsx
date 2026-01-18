export default function Testimonials() {
    const testimonials = [
        {
            text: '"We were struggling to stand out in a crowded market. Clade developed a strategy that not only redefined our brand but also increased our customer engagement by 300%."',
            clientName: "John Smith",
            designation: "CEO of Bright Horizons",
            image: "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67d94e795e96097a8e9962a1_Testimonial%20Client%20Image-3.svg"
        },
        {
            text: '"Working with Clade was the best decision we made. The end result wasn’t just a design—it was a game-changing experience for our business. Traffic and engagement have skyrocketed since the redesign."',
            clientName: "Sophia Lin",
            designation: "Owner of Bloom Cafe",
            image: "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67d94e795e96097a8e9962a3_Testimonial%20Client%20Image.svg"
        },
        {
            text: '"They delivered a fully responsive and visually striking website that perfectly captured our brand. Highly recommended. The design updates have improved our customer retention significantly."',
            clientName: "Carlos Rivera",
            designation: "Product Manager at AppSphere",
            image: "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67d95356bc7271834c56fbe3_image.svg"
        },
        {
            text: '"Working with Clade was a game-changer. The team captured our vision perfectly and delivered a website that exceeded our expectations. The process was seamless, and the results were stunning!"',
            clientName: "Sarah Johnson",
            designation: "CEO of BrightTech Solutions",
            image: "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67d94e795e96097a8e9962a2_Testimonial%20Client%20Image-2.svg"
        }
    ];

    return (
        <section className="section" id="Contact-form">
            <div className="w-layout-blockcontainer container w-container">
                <ul className="list" role="list">
                    <li>
                        <div className="banner-list-flex">
                            <div className="about-number-wrapper">
                                <p className="section-title-style">Testimonials</p>
                            </div>
                        </div>
                    </li>
                </ul>
                <div className="tesitmonial-content-wrapper">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="testimonial-slider-content-wrapper">
                            <p className="testimonial-slider-text">{testimonial.text}</p>
                            <div className="testimonial-client-info-wrapper">
                                <img alt="" className="testimonial-client-image" src={testimonial.image} />
                                <div className="testimonial-client-details">
                                    <div className="testimonial-client-title">{testimonial.clientName}</div>
                                    <div className="testimonial-client-designation">{testimonial.designation}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
