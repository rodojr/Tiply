 "use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Copy, CreditCard, Heart, Settings, Users, Wallet } from "lucide-react";
import { useState } from "react";

export default function Dashboard() {
  const [currency, setCurrency] = useState<"UGX" | "USD">("UGX");
  const [copied, setCopied] = useState(false);
  const shareLink = "https://tiply.example/amina";
  const balance = currency === "UGX" ? "UGX 680,000" : "$183.78";

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
      window.prompt("Copy your demo profile link:", shareLink);
    }
  }

  return <main className="dashboard wrap">
    <nav className="dash-nav"><Link href="/" className="brand"><span className="brand-mark">T</span> tiply</Link><Link href="/" className="back-link"><ArrowLeft size={16}/> Back to site</Link></nav>
    <div className="dash-heading"><div><span className="eyebrow">CREATOR SPACE</span><h1>Welcome back, Amina</h1><p className="muted">Here is a snapshot of your creator page.</p></div><button className="button button-outline" onClick={copyLink}><Copy size={16}/>{copied ? "Copied" : "Copy profile link"}</button></div>
    <div className="dash-grid">
      <section className="dash-main">
        <div className="panel balance-panel"><div className="panel-title"><span><Wallet size={18}/> Demo overview</span><select value={currency} onChange={e=>setCurrency(e.target.value as "UGX"|"USD")} aria-label="Currency"><option>UGX</option><option>USD</option></select></div><div className="balance-value">{balance}</div><p className="muted">Illustrative creator support total · not withdrawable</p><div className="balance-foot"><span><Heart size={15}/> 42 demo supporters</span><span>+12% this month</span></div></div>
        <div className="panel"><div className="panel-title"><strong>Recent activity</strong><span className="muted">Demo data</span></div><div className="activity"><span className="activity-icon"><Heart size={17}/></span><div><strong>Support from Daniel</strong><small>Today · Demo transaction</small></div><b>+ UGX 20,000</b></div><div className="activity"><span className="activity-icon"><Heart size={17}/></span><div><strong>Support from Sarah</strong><small>Yesterday · Demo transaction</small></div><b>+ UGX 10,000</b></div><div className="activity"><span className="activity-icon"><Users size={17}/></span><div><strong>New follower</strong><small>Yesterday</small></div><b className="muted">New</b></div></div>
      </section>
      <aside className="dash-side"><div className="panel profile-mini"><div className="avatar">AK</div><h3>Amina K.</h3><p className="muted">Illustrator</p><Link href="/profile/amina">View public page <ArrowUpRight size={15}/></Link></div><div className="panel"><div className="panel-title"><strong>Quick links</strong></div><a className="quick-link" href="#"><Settings size={16}/> Profile settings</a><a className="quick-link" href="#"><CreditCard size={16}/> Subscription plans</a><a className="quick-link" href="#"><Wallet size={16}/> Donation records</a></div></aside>
    </div>
    <p className="demo-warning">This is a front-end prototype. No money is collected, transferred, stored or paid out. All figures and activity are fictional demo data.</p>
  </main>;
}
