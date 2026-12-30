/* eslint-disable @next/next/no-img-element -- static export: sizes are prepared by hand */
import Header from "@/components/Header";
import { ChatIcon, PhoneIcon } from "@/components/Icons";
import JobForm from "@/components/JobForm";
import Motion from "@/components/Motion";
import Tour from "@/components/Tour";
import { business, faqs, services, whatsappLink } from "@/data/business";
import { reviews } from "@/data/reviews";

const schema = {
  "@context": "https://schema.org",
  "@type": "Electrician",
  name: `${business.name}, Electrician`,
  telephone: `+91${business.phone}`,
  address: { "@type": "PostalAddress", addressLocality: business.city, addressRegion: business.state, addressCountry: "IN" },
  areaServed: business.city,
  openingHoursSpecification: { "@type": "OpeningHoursSpecification", opens: business.opens, closes: business.closes },
  knowsLanguage: ["hi", "pa"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Electrical services",
    itemListElement: services.filter((s) => s.id !== "other").map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title } })),
  },
};

function Photo({ name, small, large, width, height, alt, sizes }) {
  const src = (w) => `/photos/sandeep/${name}-${w}.webp`;
  return <img src={src(large)} srcSet={`${src(small)} ${small}w, ${src(large)} ${large}w`} sizes={sizes} width={width} height={height} alt={alt} loading="lazy" decoding="async" />;
}

export default function Home() {
  const tape = services.filter((x) => x.id !== "other").map((x) => x.title);
  return (
    <Motion>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Header />

      <main>
        <Tour />

        <div className="tape" aria-hidden="true">
          <div className="tape-row">
            {[0, 1].map((n) => <span key={n}>{tape.map((name) => <b key={name}>{name}<svg viewBox="0 0 24 24" width="26" height="26"><path d="M14 1 4 14h6l-2 9L19 10h-7z" fill="currentColor" /></svg></b>)}</span>)}
          </div>
        </div>

        <section className="band about-band" id="about">
          <div className="about">
            <div className="portrait">
              <div className="face"><Photo name="portrait" small={480} large={864} width={864} height={1080} sizes="(max-width: 960px) 88vw, 460px" alt="Sandeep Kumar in a navy work uniform with a tool belt and multimeter" /></div>
            </div>
            <div>
              <h2 data-title="">Over 5 years of electrical work</h2>
              <p className="lead">Sandeep lives in Sirsa and handles almost every kind of electrical job, from one dead fan to the fitting of a whole house.</p>
              <dl className="facts" data-group="">
                <div><dt>Works at</dt><dd>Homes, shops, offices and factories</dd></div>
                <div><dt>Comes with</dt><dd>Just himself, or a team for bigger jobs</dd></div>
                <div><dt>Material</dt><dd>Yours, or he brings it</dd></div>
                <div><dt>Speaks</dt><dd>Hindi, and understands Punjabi</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <section className="band how-band" id="how">
          <h2 data-title="">From your call to the lights back on</h2>
          <ol className="steps" data-group="">
            <li><h3>Call or message</h3><p>Any time from {business.hours}. A photo of the problem on WhatsApp helps.</p></li>
            <li><h3>Agree the rate</h3><p>It depends on the work: what needs doing, and how much of it.</p></li>
            <li><h3>The work gets done</h3><p>Sandeep comes alone or with his team, whichever the job needs.</p></li>
            <li><h3>Pay your way</h3><p>Cash or online. His work comes with a guarantee.</p></li>
          </ol>
          <div className="duo" data-group="">
            <div className="frame"><div data-drift=""><Photo name="wiring" small={560} large={1009} width={1009} height={756} sizes="(max-width: 700px) 92vw, 760px" alt="Electrician testing wiring inside a brick wall in a house under construction" /></div></div>
            <div className="frame"><div data-drift=""><Photo name="panel" small={480} large={864} width={864} height={1152} sizes="(max-width: 700px) 92vw, 420px" alt="Electrician working on an open distribution board with an insulated screwdriver" /></div></div>
          </div>
        </section>

        <section className="band danger" id="safety">
          <h2 data-title="">Sparks, a burning smell or a shock?</h2>
          <ul className="safety" data-group="">
            <li><strong>Switch off the main</strong> only if you can reach it safely with dry hands.</li>
            <li><strong>Stay away</strong> from the wire, socket or machine. Never use water on it.</li>
            <li><strong>Fire or someone hurt?</strong> Call <a href="tel:112">112</a> first. Then call an electrician.</li>
          </ul>
        </section>

        {reviews.length > 0 && (
          <section className="band about-band" id="reviews">
            <h2 data-title="">What customers say</h2>
            <div className="reviews" data-group="">
              {reviews.map((r) => <figure key={r.name + r.text}><blockquote>{r.text}</blockquote><figcaption>{r.name}, {r.area}</figcaption></figure>)}
            </div>
          </section>
        )}

        <section className="band day" id="message">
          <h2 data-title="">Tell Sandeep what you need</h2>
          <p className="lead">Pick a few options and your WhatsApp message is ready.</p>
          <JobForm />
        </section>

        <section className="band day questions" id="questions">
          <h2 data-title="">Questions people ask</h2>
          <div className="faq">
            {faqs.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
          </div>
        </section>
      </main>

      <footer className="band foot">
        <p className="foot-title">Need an electrician in {business.city}?</p>
        <a className="neon" href={business.phoneLink} aria-label={`Call ${business.phonePretty}`}>
          {[...business.phonePretty].map((d, i) => <span key={i} aria-hidden="true">{d === " " ? "\u00a0" : d}</span>)}
        </a>
        <p>{business.name}, {business.city}, {business.state}. Open {business.hours}.</p>
        <p className="small">From one dead switch to a whole house, just give Sandeep a call.</p>
      </footer>

      <div className="callbar">
        <a href={business.phoneLink}><PhoneIcon /> Call</a>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer"><ChatIcon /> WhatsApp</a>
      </div>
    </Motion>
  );
}
