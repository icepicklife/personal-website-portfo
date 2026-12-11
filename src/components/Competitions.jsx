import '../styles/Experience.css';

import tiktok_photo from '../assets/images/tiktok-picture-cover.png';

const CompetitionsList = [
    {
        id: 2,
        role: "Top 10 Finalist - Regional Case Competition",
        org: "TikTok Philippines",
        desc: "Our team as a duo managed to pitch a solution that approaches the problem through a technical lens—designing prospective, tech-driven solutions aimed at improving delivery predictability, optimizing last-mile routing, and mitigating seller/platform losses before they happen. Managed to network with various opportunities within the corporation through possible career paths.",
        date: "Oct 2026 - Nov 2026",
        img: tiktok_photo,
        imgAlt: "At TikTok Philippines' Headquarters",
        accentOne: "#4fe8d8",
        accentTwo: "#f26a8d"
    }
];


export default function Competitions() {

    return (

        <section className='comps-panel' id='competitions'>

            <div className="comps-banner">
                <div className="banner-accent-left"></div>
                <h2 className="banner-name">Competitions</h2>
                <div className="banner-accent-right"></div>
            </div>

            <div className="exp-content">
                {CompetitionsList.map((item) => (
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