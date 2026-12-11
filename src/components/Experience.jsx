import '../styles/Experience.css';

import shopee_photo from '../assets/images/shopee-picture-cover.png'

const ExperienceList = [
    {
        id: 1,
        role: "Business Intelligence Intern - App Developer",
        org: "Shopee Philippines",
        desc: "Part of the Business Technologies Team, under the Business Intelligence department of the company. Performed developmental tickets on business processes projects within the pipeline that utilizes full-stack development and UX/UI while integrating automations among its features.",
        date: "May 2026 - Sept 2026",
        img: shopee_photo,
        imgAlt: "At the Shopee Philippines Main Office",
        accentOne: "#f4845f",
        accentTwo: "#f6bd60",
    }
];

export default function Experience() {

    return (

        <section className='exp-panel' id='experience'>

            <div className="exp-banner">
                <div className="banner-accent-left"></div>
                <h2 className="banner-name">Work Experience</h2>
                <div className="banner-accent-right"></div>
            </div>

            <div className="exp-content">
                {ExperienceList.map((item) => (
                    <article
                        className='exp-entry'
                        key={item.id}
                        style={{"--accent-1": item.accentOne, "--accent-2": item.accentTwo }}
                    >

                        <div className="exp-marker" aria-hidden='true'></div>

                        <div className="exp-body">
                            <h3 className="exp-role">
                                {item.role}
                            </h3>
                            <h4 className="exp-org">
                                {item.org}
                            </h4>
                            <p className="exp-desc">
                                {item.desc}
                            </p>

                            <div className="exp-media-row">
                                <figure className="exp-photo-frame">
                                    <img 
                                        src={item.arg}
                                        alt={item.imgAlt}
                                        className='exp-photo'
                                        loading='lazy'
                                    />
                                </figure>

                                <div className="exp-date">
                                    <i>{item.date}</i>
                                </div>
                            </div>
                        </div>

                    </article>
                ))}
            </div>

        </section>
    );
}