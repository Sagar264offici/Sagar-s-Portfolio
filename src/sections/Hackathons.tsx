import "./Hackathons.css";

export function Hackathons() {
  return (
    <section id="hackathons" className="section hackathons" aria-labelledby="hackathons-title">
      <div className="section-inner">
        <header className="section-head hackathons-head">
          <p className="eyebrow">HACKATHONS</p>
          <h2 id="hackathons-title" className="hackathons-title">
            I’m excited to share that I received the{" "}
            <span className="text-grad">Best Emerging Idea &amp; Future Potential Award</span>{" "}
            at AlgoNex 1.0 – National Level Hackathon, organised by Maya Devi University, Dehradun,
            on 27–28 November.
          </h2>
        </header>

        <div className="hackathons-gallery">
          <figure className="glass hackathons-photo">
            <img
              src="/hackathons/algonex-portrait.webp"
              alt="Sagar Pathak holding his AlgoNex certificate and award cheque at Maya Devi University"
              width={960}
              height={1280}
              loading="lazy"
              decoding="async"
            />
            <figcaption>At Maya Devi University</figcaption>
          </figure>

          <figure className="glass hackathons-photo">
            <img
              src="/hackathons/algonex-team.webp"
              alt="The AlgoNex team together, holding their certificates at Maya Devi University"
              width={2048}
              height={1536}
              loading="lazy"
              decoding="async"
            />
            <figcaption>With the team at AlgoNex 1.0</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
