export default function Projects() {
    const projects = [
        { number: "01", title: "Interax Website", tag: "Agency design, Website, Development", image: "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a09c871b233de5389fa8ea_project-1.jpg" },
        { number: "02", title: "Cometsuite Webapp", tag: "UI/UX, Product, Development", image: "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a0759df2aa5793bf310ca9_project-2.webp" },
        { number: "03", title: "Splayd Mobile", tag: "Branding, Art Director", image: "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a0759db035a03bc663483e_project-3.webp" },
        { number: "04", title: "Pinto-nix Design", tag: "UX Specialist, Brand, Logo", image: "https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67a0759c28ce3d7d932771cb_project-4.webp" },
    ];

    return (
        <section className="section" id="Project">
            <div className="w-layout-blockcontainer container w-container">
                <ul className="list" role="list">
                    <li>
                        <div className="banner-list-flex">
                            <div className="about-number-wrapper">
                                <p className="section-title-style">Projects</p>
                            </div>
                        </div>
                    </li>
                </ul>
                <div className="project-wrapper">
                    {projects.map((project, index) => (
                        <a key={index} className="project-wrap w-inline-block" href="https://www.behance.net/" target="_blank">
                            <div className="project-image-wrap">
                                <img alt={project.title} src={project.image} />
                                <div className="cursor-box">
                                    <img alt="" className="cursor-image" src="https://cdn.prod.website-files.com/679483819d9e3571bda6479b/67ac689065ec477c92111463_cursor-arrow.svg" />
                                </div>
                            </div>
                            <div>
                                <p className="project-number">{project.number}</p>
                                <h5 className="project-title">{project.title}</h5>
                                <p className="project-tag">{project.tag}</p>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
