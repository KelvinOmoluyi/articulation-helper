import { useState } from "react";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

const MODES = ["Decode", "Articulate", "Vocabulary"];

const VOCAB_WORDS = [
  {
    word: "Leverage",
    definition: "Using a small input to produce a disproportionately large output — in time, capital, or influence.",
    example: "Code and media are forms of leverage: they work while you sleep.",
    usage: "Founders talk about leverage constantly because the goal is to stop trading time for money.",
  },
  {
    word: "Conviction",
    definition: "A deeply held belief you're willing to act on — and defend — even when others disagree.",
    example: "You need strong conviction to build something the market hasn't validated yet.",
    usage: "When investors ask 'why you?' they're probing for conviction, not just credentials.",
  },
  {
    word: "Arbitrage",
    definition: "Exploiting a gap — in knowledge, timing, or pricing — before the market corrects it.",
    example: "Most great startups are information arbitrage: the founder knew something others didn't.",
    usage: "Not just financial — you can arbitrage attention, skill sets, or geographic markets.",
  },
  {
    word: "Asymmetric",
    definition: "When the upside of a bet is far larger than the downside.",
    example: "Starting a company is an asymmetric bet — limited downside, nearly unlimited upside.",
    usage: "Founders think in asymmetric bets. Most people don't.",
  },
  {
    word: "Compounding",
    definition: "Growth that builds on itself — skills, relationships, and reputation all compound.",
    example: "Building in public compounds your audience faster than any ad spend.",
    usage: "Ask: does this action compound over time, or does it reset?",
  },
  {
    word: "Narrative",
    definition: "The story you tell about your company that makes people want to be part of it.",
    example: "A strong narrative turns customers into evangelists and strangers into employees.",
    usage: "Fundraising is mostly narrative. So is recruiting. So is sales.",
  },
];

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:ital,wght@0,400;0,500;1,400&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
body{background:#0a0a0a;color:#e8e4dc;font-family:'Syne',sans-serif;min-height:100vh}
.app{max-width:720px;margin:0 auto;padding:48px 24px 80px}
.eyebrow{font-family:'DM Mono',monospace;font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:#c8f04a;margin-bottom:12px}
h1{font-size:clamp(32px,6vw,52px);font-weight:800;line-height:1.05;letter-spacing:-.03em;color:#f0ece4;margin-bottom:14px}
h1 span{color:#c8f04a}
.subtitle{font-family:'DM Mono',monospace;font-size:13px;color:#6b6760;line-height:1.6;margin-bottom:48px}
.tabs{display:flex;gap:4px;margin-bottom:36px;background:#141414;border:1px solid #222;border-radius:12px;padding:4px}
.tab{flex:1;padding:10px 16px;border:none;background:transparent;color:#6b6760;font-family:'Syne',sans-serif;font-size:13px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;border-radius:9px;cursor:pointer;transition:all .2s}
.tab:hover{color:#e8e4dc}
.tab.active{background:#c8f04a;color:#0a0a0a}
.card{background:#111;border:1px solid #1e1e1e;border-radius:16px;padding:28px}
.stitle{font-size:17px;font-weight:700;color:#f0ece4;margin-bottom:6px}
.sdesc{font-family:'DM Mono',monospace;font-size:12px;color:#555;margin-bottom:20px;line-height:1.6}
.clabel{font-family:'DM Mono',monospace;font-size:11px;letter-spacing:.15em;text-transform:uppercase;color:#c8f04a;margin-bottom:10px}
textarea{width:100%;min-height:120px;background:#0d0d0d;border:1px solid #2a2a2a;border-radius:10px;color:#e8e4dc;font-family:'DM Mono',monospace;font-size:14px;line-height:1.7;padding:14px 16px;resize:vertical;outline:none;transition:border-color .2s}
textarea:focus{border-color:#c8f04a44}
textarea::placeholder{color:#3a3a3a}
.btn{margin-top:14px;width:100%;padding:14px;background:#c8f04a;color:#0a0a0a;border:none;border-radius:10px;font-family:'Syne',sans-serif;font-size:14px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;cursor:pointer;transition:opacity .2s,transform .15s}
.btn:hover{opacity:.88;transform:translateY(-1px)}
.btn:disabled{opacity:.3;cursor:not-allowed;transform:none}
.ocard{margin-top:20px;background:#0d0d0d;border:1px solid #2a2a2a;border-radius:12px;padding:22px;animation:fadeIn .3s ease}
@keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
.olabel{font-family:'DM Mono',monospace;font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:#444;margin-bottom:16px}
.oh{font-weight:700;font-size:13px;color:#c8f04a;margin:14px 0 6px;letter-spacing:.02em}
.ob{font-family:'DM Mono',monospace;font-size:13.5px;line-height:1.75;color:#ccc8c0}
.obl{font-family:'DM Mono',monospace;font-size:13px;line-height:1.7;color:#a0a09a;padding-left:10px}
.lbar{height:2px;background:linear-gradient(90deg,transparent,#c8f04a,transparent);border-radius:2px;margin-top:20px;animation:sweep 1.2s ease infinite}
@keyframes sweep{0%{background-position:-100% 0}100%{background-position:200% 0}}
.vnav{display:flex;justify-content:space-between;align-items:center;margin-bottom:20px}
.vctr{font-family:'DM Mono',monospace;font-size:12px;color:#444}
.nbtns{display:flex;gap:8px}
.nbtn{padding:6px 14px;background:#1a1a1a;border:1px solid #2a2a2a;border-radius:8px;color:#888;font-family:'Syne',sans-serif;font-size:12px;font-weight:600;cursor:pointer;transition:all .2s}
.nbtn:hover{background:#222;color:#e8e4dc}
.vcard{perspective:1000px;height:260px;cursor:pointer}
.vinner{position:relative;width:100%;height:100%;transition:transform .5s cubic-bezier(.4,0,.2,1);transform-style:preserve-3d}
.vinner.flipped{transform:rotateY(180deg)}
.vface{position:absolute;width:100%;height:100%;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:14px;padding:28px;display:flex;flex-direction:column;justify-content:center}
.vfront{background:#141414;border:1px solid #2a2a2a}
.vback{background:#0f1a08;border:1px solid #2d3d20;transform:rotateY(180deg)}
.vword{font-size:36px;font-weight:800;letter-spacing:-.02em;color:#f0ece4;margin-bottom:10px}
.vtap{font-family:'DM Mono',monospace;font-size:12px;color:#3a3a3a;letter-spacing:.1em}
.vdef{font-family:'DM Mono',monospace;font-size:13.5px;line-height:1.7;color:#ccc8c0;margin-bottom:16px}
.vex{font-style:italic;font-family:'DM Mono',monospace;font-size:12.5px;color:#c8f04a99;border-left:2px solid #c8f04a33;padding-left:12px;line-height:1.65;margin-bottom:14px}
.vuse{font-family:'DM Mono',monospace;font-size:12px;color:#555;line-height:1.6}
.fhint{text-align:center;margin-top:14px;font-family:'DM Mono',monospace;font-size:11px;color:#2e2e2e;letter-spacing:.1em}
`;

const callGroq = async (sys, msg) => {
  const res = await fetch(`${SUPABASE_URL}/functions/v1/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "apikey": SUPABASE_ANON_KEY,
      "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
    },
    body: JSON.stringify({ system: sys, message: msg }),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error);
  return data.text || "No response.";
};

function OutputBlock({ text }) {
  return (
    <div>
      {text.split("\n").map((line, i) => {
        if (/^\d\.\s[A-Z]/.test(line) || /^[A-Z ]{4,}[—:]/.test(line)) {
          return <p key={i} className="oh">{line}</p>;
        }
        if (line.startsWith("- ") || line.startsWith("• ")) {
          return <p key={i} className="obl">{line}</p>;
        }
        if (line.trim() === "") {
          return <br key={i} />;
        }
        return <p key={i} className="ob">{line}</p>;
      })}
    </div>
  );
}

export default function App() {
  const [mode, setMode] = useState("Decode");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState(null);
  const [loading, setLoading] = useState(false);
  const [vi, setVi] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const switchMode = (m) => { setMode(m); setInput(""); setOutput(null); };

  const runDecode = async () => {
    if (!input.trim()) return;
    setLoading(true); setOutput(null);
    try {
      const sys = `You are a communication coach for founders. When given a founder post, break it down in 3 parts:
1. SURFACE MEANING — What they literally said (1-2 sentences)
2. REAL INTENT — What they are signaling or trying to achieve (2-3 sentences)
3. KEY REASONING PATTERN — The mental model used (1-2 sentences + name the pattern)
Be sharp and direct. Use those exact headers.`;
      setOutput(await callGroq(sys, input));
    } catch (e) {
      setOutput(`Error: ${e.message}`);
    }
    setLoading(false);
  };

  const runArticulate = async () => {
    if (!input.trim()) return;
    setLoading(true); setOutput(null);
    try {
      const sys = `You are a communication coach for a software developer entering their founder era.
When given a rough thought, respond in 3 parts:
1. FOUNDER VERSION — Rewrite it as a sharp, confident founder would say it. Precise. No filler. Direct.
2. WHAT CHANGED — Bullet points (max 4) on specific word choices or structural changes and why.
3. POWER PHRASE — One sentence that could stand alone as a tweet or quote.
Keep it tight. No preamble.`;
      setOutput(await callGroq(sys, input));
    } catch (e) {
      setOutput(`Error: ${e.message}`);
    }
    setLoading(false);
  };

  const w = VOCAB_WORDS[vi];

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <p className="eyebrow">Founder Communication Training</p>
        <h1>Speak Like<br />You <span>Mean It</span></h1>
        <p className="subtitle">Three daily drills. Sharper reasoning. Precise vocabulary. Built for your founder era.</p>

        <div className="tabs">
          {MODES.map((m) => (
            <button key={m} className={mode === m ? "tab active" : "tab"} onClick={() => switchMode(m)}>{m}</button>
          ))}
        </div>

        {mode === "Decode" && (
          <div className="card">
            <p className="stitle">Founder Post Decoder</p>
            <p className="sdesc">Paste a tweet, post, or quote from a founder. Understand what they really mean, what they are signaling, and how their reasoning is structured.</p>
            <p className="clabel">Paste the post</p>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g. The biggest mistake founders make is optimizing for speed before finding signal."
            />
            <button className="btn" onClick={runDecode} disabled={loading || !input.trim()}>
              {loading ? "Analyzing..." : "Decode →"}
            </button>
            {loading && <div className="lbar" />}
            {output && (
              <div className="ocard">
                <p className="olabel">Breakdown</p>
                <OutputBlock text={output} />
              </div>
            )}
          </div>
        )}

        {mode === "Articulate" && (
          <div className="card">
            <p className="stitle">Outarticulate</p>
            <p className="sdesc">Write a raw thought however it comes out. Get back a sharper founder version and learn exactly what changed and why.</p>
            <p className="clabel">Your rough thought</p>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g. I think people don't really get how hard it is to build something people actually want..."
            />
            <button className="btn" onClick={runArticulate} disabled={loading || !input.trim()}>
              {loading ? "Rewriting..." : "Sharpen It →"}
            </button>
            {loading && <div className="lbar" />}
            {output && (
              <div className="ocard">
                <p className="olabel">Founder Version</p>
                <OutputBlock text={output} />
              </div>
            )}
          </div>
        )}

        {mode === "Vocabulary" && (
          <div className="card">
            <p className="stitle">Founder Vocabulary</p>
            <p className="sdesc">High-leverage words operators and founders actually use. Tap the card to flip.</p>
            <div className="vnav">
              <span className="vctr">{vi + 1} / {VOCAB_WORDS.length}</span>
              <div className="nbtns">
                <button className="nbtn" onClick={() => { setVi((i) => (i - 1 + VOCAB_WORDS.length) % VOCAB_WORDS.length); setFlipped(false); }}>Prev</button>
                <button className="nbtn" onClick={() => { setVi((i) => (i + 1) % VOCAB_WORDS.length); setFlipped(false); }}>Next</button>
              </div>
            </div>
            <div className="vcard" onClick={() => setFlipped((f) => !f)}>
              <div className={flipped ? "vinner flipped" : "vinner"}>
                <div className="vface vfront">
                  <p className="vword">{w.word}</p>
                  <p className="vtap">tap to see definition</p>
                </div>
                <div className="vface vback">
                  <p className="vdef">{w.definition}</p>
                  <p className="vex">{w.example}</p>
                  <p className="vuse">{w.usage}</p>
                </div>
              </div>
            </div>
            <p className="fhint">TAP CARD TO FLIP</p>
          </div>
        )}
      </div>
    </>
  );
}
