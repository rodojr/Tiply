import Link from "next/link";
import { ArrowUpRight, Heart, Music2, ShieldCheck, Sparkles } from "lucide-react";

const creators = [
  { name: "Amina Creates", category: "Illustration & design", handle: "amina", amount: "UGX 2.4M" },
  { name: "Kato Beats", category: "Music producer", handle: "kato", amount: "UGX 1.8M" },
  { name: "Nia Stories", category: "Writing & storytelling", handle: "nia", amount: "UGX 960K" },
];

export default function Home() {
  return (
    <main>
      <nav className="nav wrap">
        <Link className="brand" href="/"><span className="brand-mark">T</span> tiply</Link>
        <div className="nav-links"><a href="#how">How it works</a><a href="#creators">Creators</a><Link className="nav-cta" href="/dashboard">Open dashboard <ArrowUpRight size={16}/></Link></div>
      </nav>

      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={15}/> A little support goes a long way</div>
          <h1>Make room for the people who <em>create.</em></h1>
          <p className="hero-text">Tiply gives creators a simple page to share their work and receive support from the people who believe in it.</p>
          <div className="hero-actions"><Link className="button button-gold" href="/dashboard">Explore the demo <ArrowUpRight size={17}/></Link><a className="button button-quiet" href="#how">See how it works</a></div>
          <div className="trust-line"><ShieldCheck size={16}/> Demo experience · No real payments are processed</div>
        </div>
        <div className="hero-card">
          <div className="card-top"><span className="live-dot"/> CREATOR SPOTLIGHT <span>✦</span></div>
          <div className="avatar avatar-large">AK</div>
          <h2>Amina K.</h2><p className="muted">Illustrator · Kampala, Uganda</p>
          <div className="quote">“Making art that reminds us where we come from.”</div>
          <div className="progress-label"><span>Community goal</span><strong>68%</strong></div>
          <div className="progress"><span/></div>
          <div className="card-bottom"><div><strong>UGX 680,000</strong><small>raised in this demo</small></div><Link href="/profile/amina" className="circle-link"><ArrowUpRight size={19}/></Link></div>
        </div>
      </section>

      <section className="stats wrap"><div><strong>One page</strong><span>Your work in one place</span></div><div><strong>Two currencies</strong><span>UGX and USD display</span></div><div><strong>Built for creators</strong><span>Simple support experience</span></div></section>

      <section className="section wrap" id="how">
        <div className="section-heading"><span className="eyebrow">SIMPLE BY DESIGN</span><h2>Support should feel effortless.</h2></div>
        <div className="steps"><article><span className="step-no">01</span><Heart/><h3>Find a creator</h3><p>Discover a creator&apos;s page and learn about what they make.</p></article><article><span className="step-no">02</span><Music2/><h3>Choose your support</h3><p>Pick a contribution amount. The current checkout is a safe demo.</p></article><article><span className="step-no">03</span><Sparkles/><h3>Keep them creating</h3><p>Creators can share updates and thank their supporters.</p></article></div>
      </section>

      <section className="section wrap" id="creators">
        <div className="section-heading row-heading"><div><span className="eyebrow">COMMUNITY</span><h2>Creators to discover</h2></div><span className="muted">Sample profiles</span></div>
        <div className="creator-grid">{creators.map((creator, i) => <Link href={`/profile/${creator.handle}`} className="creator-card" key={creator.handle}><div className={`avatar avatar-${i}`}>{creator.name.split(" ").map(x=>x[0]).join("")}</div><div><h3>{creator.name}</h3><p>{creator.category}</p></div><ArrowUpRight className="creator-arrow" size={18}/><small>{creator.amount} supported <span>· demo</span></small></Link>)}</div>
      </section>
      <footer className="footer wrap"><Link className="brand" href="/"><span className="brand-mark">T</span> tiply</Link><span>Made for the people who make things.</span><span>© 2026 Tiply demo</span></footer>
    </main>
  );
}
