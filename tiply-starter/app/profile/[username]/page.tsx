 "use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Heart, ShieldCheck } from "lucide-react";
import { useState } from "react";

export default function CreatorProfile({ params }: { params: { username: string } }) {
  const [amount, setAmount] = useState("10000");
  const [message, setMessage] = useState("");
  const [showDemo, setShowDemo] = useState(false);
  const name = params.username === "kato" ? "Kato Beats" : params.username === "nia" ? "Nia Stories" : "Amina K.";
  const category = params.username === "kato" ? "Music producer" : params.username === "nia" ? "Writer & storyteller" : "Illustrator";

  return <main className="profile-page wrap">
    <nav className="dash-nav"><Link href="/" className="brand"><span className="brand-mark">T</span> tiply</Link><Link href="/" className="back-link"><ArrowLeft size={16}/> Discover creators</Link></nav>
    <section className="profile-layout">
      <div className="profile-info"><div className="avatar avatar-large"> {name.split(" ").map(x=>x[0]).join("")} </div><span className="eyebrow">CREATOR PROFILE</span><h1>{name}</h1><p className="muted">{category} · Kampala, Uganda</p><p className="profile-bio">Sharing original work, ideas and little moments with a community that makes creating worthwhile.</p><div className="profile-stats"><div><strong>128</strong><span>Community</span></div><div><strong>42</strong><span>Supporters</span></div><div><strong>18</strong><span>Posts</span></div></div></div>
      <div className="panel donate-panel"><span className="eyebrow">SUPPORT THIS CREATOR</span><h2>Send a little encouragement.</h2><p className="muted">Choose a demo amount to preview the supporter experience.</p><div className="amount-options">{["5000","10000","20000","50000"].map(v=><button key={v} className={amount===v?"amount active":"amount"} onClick={()=>setAmount(v)}>UGX {Number(v).toLocaleString("en-UG")}</button>)}</div><label className="field-label" htmlFor="message">Add a message (optional)</label><textarea id="message" value={message} onChange={e=>setMessage(e.target.value)} placeholder="Keep creating!" rows={3}/><button className="button button-gold full" onClick={()=>setShowDemo(true)}><Heart size={17}/> Preview demo donation</button>{showDemo&&<div className="demo-result"><strong>Demo donation prepared</strong><p>UGX {Number(amount).toLocaleString("en-UG")} for {name}. No payment has been made.</p><button onClick={()=>setShowDemo(false)}>Close</button></div>}<div className="secure-note"><ShieldCheck size={15}/> Demo only · no mobile money prompt will be sent</div></div>
    </section>
    <div className="profile-footer"><span>Support independent creators with Tiply</span><Link href="/dashboard">Creator dashboard <ArrowUpRight size={15}/></Link></div>
  </main>;
}
