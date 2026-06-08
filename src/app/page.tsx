'use client';

import { useState, useEffect, useRef } from 'react';

// ─── TYPES ───────────────────────────────────────────
interface Token {
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  volume: number;
  riskScore: number;
}

interface WhaleTx {
  wallet: string;
  action: 'buy' | 'sell';
  token: string;
  amount: number;
  time: string;
}

// ─── MOCK DATA ───────────────────────────────────────
const TRENDING: Token[] = [
  { name: 'NexAI', symbol: 'NAI', price: 0.0042, change24h: 340, volume: 2400000, riskScore: 15 },
  { name: 'SolForge', symbol: 'FORGE', price: 0.89, change24h: 45, volume: 890000, riskScore: 32 },
  { name: 'MemeLord', symbol: 'LORD', price: 0.00012, change24h: -67, volume: 5600000, riskScore: 89 },
  { name: 'DeFi Chain', symbol: 'DFC', price: 12.4, change24h: 8, volume: 12000000, riskScore: 12 },
  { name: 'RugToken', symbol: 'RUG', price: 0.000003, change24h: -94, volume: 120000, riskScore: 97 },
];

const WHALE_TXS: WhaleTx[] = [
  { wallet: '0x7a3...f2e1', action: 'buy', token: 'NAI', amount: 45000, time: '2m ago' },
  { wallet: '0x9b1...a4c3', action: 'buy', token: 'DFC', amount: 120000, time: '5m ago' },
  { wallet: '0x3d8...b7f2', action: 'sell', token: 'RUG', amount: 890000, time: '8m ago' },
  { wallet: '0x5e2...c9a1', action: 'buy', token: 'FORGE', amount: 67000, time: '12m ago' },
  { wallet: '0x8f4...d1b3', action: 'sell', token: 'LORD', amount: 2300000, time: '15m ago' },
];

const ALERTS = [
  { type: 'rug', severity: 'critical', msg: 'Liquidity drain detected: RUG (-94%)', time: 'just now' },
  { type: 'whale', severity: 'high', msg: 'Whale bought $45K NAI (+340%)', time: '2m ago' },
  { type: 'new', severity: 'medium', msg: 'New AI token: NAI bonding in 45%', time: '5m ago' },
];

// ─── SECTION LABEL ───────────────────────────────────
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-[var(--accent)] opacity-70">
      {children}
    </span>
  );
}

// ─── HERO ────────────────────────────────────────────
function Hero() {
  const [typed, setTyped] = useState('');
  const fullText = 'Find Alpha Before The Market Does.';
  const [wallet, setWallet] = useState('');
  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState<Token | null>(null);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i <= fullText.length) {
        setTyped(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 40);
    return () => clearInterval(interval);
  }, []);

  const handleScan = () => {
    if (!wallet || wallet.length < 10) return;
    setScanning(true);
    setScanResult(null);
    setTimeout(() => {
      setScanResult(TRENDING[Math.floor(Math.random() * TRENDING.length)]);
      setScanning(false);
    }, 1500);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient orb — subtle, not stars */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(0,212,255,0.06)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="relative z-10 max-w-[1280px] mx-auto px-6 py-32 w-full">
        {/* Nav */}
        <nav className="absolute top-0 left-0 right-0 px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[var(--accent)] flex items-center justify-center">
              <span className="text-black font-bold text-sm">N</span>
            </div>
            <span className="font-mono text-sm font-bold tracking-wider">NEXUS</span>
          </div>
          <div className="flex items-center gap-8">
            <a href="#product" className="text-sm text-[var(--text-body)] hover:text-white transition-colors">Product</a>
            <a href="#intelligence" className="text-sm text-[var(--text-body)] hover:text-white transition-colors">Intelligence</a>
            <a href="#pricing" className="text-sm text-[var(--text-body)] hover:text-white transition-colors">Pricing</a>
            <button className="bg-white text-black px-5 py-2 rounded-lg text-sm font-semibold hover:bg-[var(--accent)] transition-colors">
              Get Started
            </button>
          </div>
        </nav>

        <div className="grid lg:grid-cols-2 gap-16 items-center pt-24">
          {/* LEFT — Copy */}
          <div>
            <SectionLabel>AI-Powered Crypto Intelligence</SectionLabel>
            <h1 className="text-[clamp(2.5rem,6vw,5rem)] font-extrabold leading-[1.05] mt-6 tracking-tight">
              {typed}
              <span className="inline-block w-[3px] h-[1em] bg-[var(--accent)] animate-pulse ml-1 align-middle" />
            </h1>
            <p className="text-lg text-[var(--text-body)] mt-8 max-w-lg leading-relaxed">
              Real-time whale tracking. AI rug detection. Smart alerts before the pump.
              Stop reading about alpha. Start front-running it.
            </p>
            
            {/* Wallet Scanner */}
            <div className="mt-10 max-w-md">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={wallet}
                  onChange={(e) => setWallet(e.target.value)}
                  placeholder="Paste token address to scan..."
                  className="flex-1 bg-[var(--bg-card)] border border-[var(--border)] rounded-lg px-4 py-3 text-sm text-white placeholder:text-[var(--text-body)] focus:outline-none focus:border-[var(--accent)] transition-colors font-mono"
                />
                <button
                  onClick={handleScan}
                  disabled={scanning}
                  className="bg-[var(--accent)] text-black px-6 py-3 rounded-lg text-sm font-bold hover:brightness-110 transition-all disabled:opacity-50 whitespace-nowrap"
                >
                  {scanning ? 'Scanning...' : 'Scan'}
                </button>
              </div>

              {/* Scan Result */}
              {scanResult && (
                <div className="mt-4 bg-[var(--bg-card)] border border-[var(--border)] rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold">{scanResult.name}</span>
                        <span className="text-[var(--text-body)] font-mono text-sm">${scanResult.symbol}</span>
                      </div>
                      <div className="text-sm text-[var(--text-body)] mt-1">
                        Vol: ${(scanResult.volume / 1000000).toFixed(1)}M
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`text-sm font-bold ${scanResult.change24h > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                        {scanResult.change24h > 0 ? '+' : ''}{scanResult.change24h}%
                      </span>
                      <div className="mt-1">
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                          scanResult.riskScore < 30 ? 'bg-emerald-500/10 text-emerald-400' :
                          scanResult.riskScore < 70 ? 'bg-yellow-500/10 text-yellow-400' :
                          'bg-red-500/10 text-red-400'
                        }`}>
                          Risk: {scanResult.riskScore}/100
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT — Live Dashboard */}
          <div className="relative">
            <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs text-[var(--text-body)]">LIVE FEED</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs text-emerald-400 font-mono">CONNECTED</span>
                </div>
              </div>

              {/* Whale TX List */}
              <div className="space-y-3">
                {WHALE_TXS.map((tx, i) => (
                  <div key={i} className="flex items-center justify-between py-3 border-b border-[var(--border)] last:border-0">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                        tx.action === 'buy' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                      }`}>
                        {tx.action === 'buy' ? '↑' : '↓'}
                      </div>
                      <div>
                        <div className="text-sm font-mono">{tx.wallet}</div>
                        <div className="text-xs text-[var(--text-body)]">
                          {tx.action === 'buy' ? 'Bought' : 'Sold'} ${tx.token}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-mono">${(tx.amount / 1000).toFixed(0)}K</div>
                      <div className="text-[10px] text-[var(--text-body)]">{tx.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Decorative glow */}
            <div className="absolute -inset-4 bg-[var(--accent)]/5 rounded-3xl blur-2xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── PROBLEM ─────────────────────────────────────────
function Problem() {
  return (
    <section className="py-32 px-6">
      <div className="max-w-[680px] mx-auto text-center">
        <SectionLabel>The Problem</SectionLabel>
        <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-bold mt-6 leading-tight">
          You're trading blind in a market that never sleeps.
        </h2>
        <p className="text-[var(--text-body)] text-lg mt-6 leading-relaxed">
          By the time you see the alpha, it's already priced in. Whales front-run. Rugs drain. Sniper bots eat your lunch.
        </p>
      </div>
    </section>
  );
}

// ─── INTELLIGENCE ENGINE ─────────────────────────────
function IntelligenceEngine() {
  const steps = [
    { label: 'Whale buys', desc: '$50K SOL into new token' },
    { label: 'AI detects', desc: 'Pattern matches early pump signal' },
    { label: 'Alert sent', desc: 'Push to your phone in <2s' },
    { label: 'You trade', desc: 'Front-run the crowd' },
  ];

  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % steps.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="intelligence" className="py-32 px-6">
      <div className="max-w-[1100px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* LEFT */}
          <div>
            <SectionLabel>How It Works</SectionLabel>
            <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-bold mt-6 leading-tight">
              Intelligence at machine speed.
            </h2>

            <div className="mt-12 space-y-6">
              {steps.map((step, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-4 transition-all duration-500 ${
                    i === active ? 'opacity-100' : 'opacity-30'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-mono text-sm font-bold shrink-0 transition-all ${
                    i === active ? 'bg-[var(--accent)] text-black' : 'bg-[var(--bg-card)] text-[var(--text-body)] border border-[var(--border)]'
                  }`}>
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <div>
                    <div className="font-bold">{step.label}</div>
                    <div className="text-sm text-[var(--text-body)] mt-1">{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Animated Visualization */}
          <div className="relative">
            <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-6">
              {/* Alert Feed */}
              <div className="space-y-3">
                {ALERTS.map((alert, i) => (
                  <div
                    key={i}
                    className={`flex items-start gap-3 p-3 rounded-lg border transition-all ${
                      alert.severity === 'critical' ? 'bg-red-500/5 border-red-500/20' :
                      alert.severity === 'high' ? 'bg-yellow-500/5 border-yellow-500/20' :
                      'bg-[var(--bg-card)] border-[var(--border)]'
                    }`}
                  >
                    <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${
                      alert.severity === 'critical' ? 'bg-red-500' :
                      alert.severity === 'high' ? 'bg-yellow-500' :
                      'bg-[var(--accent)]'
                    }`} />
                    <div>
                      <div className="text-sm">{alert.msg}</div>
                      <div className="text-[10px] text-[var(--text-body)] mt-1 font-mono">{alert.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute -inset-4 bg-[var(--accent)]/5 rounded-3xl blur-2xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── PRODUCT ─────────────────────────────────────────
function Product() {
  return (
    <section id="product" className="py-32 px-6">
      <div className="max-w-[1100px] mx-auto">
        <div className="text-center mb-20">
          <SectionLabel>Product</SectionLabel>
          <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-bold mt-6">
            Everything you need. Nothing you don't.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: 'Rug Scanner', desc: 'Paste any token address. Get a risk score in seconds. Powered by on-chain AI analysis.', icon: '🛡️' },
            { title: 'Whale Tracker', desc: 'Follow smart money in real-time. See what wallets are buying before the crowd.', icon: '🐋' },
            { title: 'Smart Alerts', desc: 'Custom alerts for price moves, liquidity changes, and wallet activity.', icon: '🔔' },
          ].map((feature, i) => (
            <div key={i} className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-8 hover:border-[var(--accent)]/30 transition-colors group">
              <div className="text-3xl mb-6">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-[var(--text-body)] text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── SOCIAL PROOF ────────────────────────────────────
function SocialProof() {
  const stats = [
    { value: '2.4M+', label: 'Tokens Scanned' },
    { value: '150K+', label: 'Rugs Detected' },
    { value: '99.7%', label: 'Detection Accuracy' },
    { value: '<2s', label: 'Alert Latency' },
  ];

  return (
    <section className="py-32 px-6">
      <div className="max-w-[1100px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-[clamp(1.5rem,3vw,2.5rem)] font-bold text-[var(--accent)] font-mono">
                {stat.value}
              </div>
              <div className="text-sm text-[var(--text-body)] mt-2">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── PRICING ─────────────────────────────────────────
function Pricing() {
  const plans = [
    {
      name: 'HODL',
      price: 'Free',
      features: ['5 scans/day', 'Basic alerts', 'Public data only'],
      cta: 'Start Free',
      featured: false,
    },
    {
      name: 'ALPHA',
      price: '$29',
      period: '/mo',
      features: ['Unlimited scans', 'Real-time alerts', 'Whale tracker', 'Telegram alerts', 'API access'],
      cta: 'Get Alpha',
      featured: true,
    },
    {
      name: 'INSTITUTIONAL',
      price: '$199',
      period: '/mo',
      features: ['Everything in Alpha', 'Custom alerts', 'Dedicated support', 'White-label', 'Priority data'],
      cta: 'Contact Sales',
      featured: false,
    },
  ];

  return (
    <section id="pricing" className="py-32 px-6">
      <div className="max-w-[1100px] mx-auto">
        <div className="text-center mb-20">
          <SectionLabel>Pricing</SectionLabel>
          <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-bold mt-6">
            Start free. Scale when you're ready.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`rounded-2xl p-8 ${
                plan.featured
                  ? 'bg-[var(--accent)]/5 border-2 border-[var(--accent)]/30'
                  : 'bg-[var(--bg-card)] border border-[var(--border)]'
              }`}
            >
              {plan.featured && (
                <span className="text-[10px] font-mono tracking-wider uppercase text-[var(--accent)] bg-[var(--accent)]/10 px-3 py-1 rounded-full">
                  Most Popular
                </span>
              )}
              <h3 className="text-xl font-bold mt-6">{plan.name}</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold">{plan.price}</span>
                {plan.period && <span className="text-[var(--text-body)] text-sm">{plan.period}</span>}
              </div>
              <ul className="mt-8 space-y-3">
                {plan.features.map((feature, j) => (
                  <li key={j} className="text-sm text-[var(--text-body)] flex items-center gap-2">
                    <span className="text-[var(--accent)]">→</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full mt-8 py-3 rounded-lg text-sm font-bold transition-all ${
                  plan.featured
                    ? 'bg-[var(--accent)] text-black hover:brightness-110'
                    : 'bg-white/5 text-white border border-[var(--border)] hover:bg-white/10'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ─────────────────────────────────────────────
function FAQ() {
  const faqs = [
    { q: 'How does the rug scanner work?', a: 'We analyze on-chain data including dev wallet activity, liquidity lock status, holder distribution, and contract code to generate a real-time risk score.' },
    { q: 'Is this legal?', a: '100%. We only analyze public on-chain data. No unauthorized access, no exploits. Just intelligence.' },
    { q: "What chains do you support?", a: 'Solana and Base at launch. Ethereum, BNB Chain, and Arbitrum coming soon.' },
    { q: 'Can I cancel anytime?', a: 'Yes. No contracts. No questions asked. Cancel anytime from your dashboard.' },
  ];

  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-32 px-6">
      <div className="max-w-[680px] mx-auto">
        <div className="text-center mb-16">
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-bold mt-6">
            Questions? Answered.
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-[var(--bg-card)] border border-[var(--border)] rounded-lg overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="font-semibold text-sm pr-4">{faq.q}</span>
                <span className={`text-[var(--accent)] text-lg transition-transform ${open === i ? 'rotate-45' : ''}`}>+</span>
              </button>
              {open === i && (
                <div className="px-5 pb-5 text-[var(--text-body)] text-sm leading-relaxed border-t border-[var(--border)] pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA ─────────────────────────────────────────────
function CTA() {
  return (
    <section className="py-32 px-6">
      <div className="max-w-[680px] mx-auto text-center">
        <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold leading-tight">
          Stop chasing alpha.
          <br />
          <span className="text-[var(--accent)]">Start finding it.</span>
        </h2>
        <p className="text-[var(--text-body)] text-lg mt-6">
          Join 12,000+ traders using NEXUS to front-run the market.
        </p>
        <button className="mt-10 bg-[var(--accent)] text-black px-10 py-4 rounded-lg text-lg font-bold hover:brightness-110 transition-all">
          Get Started Free →
        </button>
      </div>
    </section>
  );
}

// ─── FOOTER ──────────────────────────────────────────
function Footer() {
  return (
    <footer className="border-t border-[var(--border)] py-12 px-6">
      <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-[var(--accent)] flex items-center justify-center">
            <span className="text-black font-bold text-xs">N</span>
          </div>
          <span className="font-mono text-sm font-bold tracking-wider">NEXUS</span>
          <span className="text-[var(--text-body)] text-xs ml-2">© 2026</span>
        </div>
        <div className="flex items-center gap-8 text-sm text-[var(--text-body)]">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
        </div>
      </div>
    </footer>
  );
}

// ─── PAGE ────────────────────────────────────────────
export default function Home() {
  return (
    <main>
      <Hero />
      <Problem />
      <IntelligenceEngine />
      <Product />
      <SocialProof />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
