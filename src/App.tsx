import { useState, useEffect, useRef } from "react";

const C = {
  black:"#080808", charcoal:"#111", steel:"#1a1a1a", plate:"#222",
  iron:"#2e2e2e", smoke:"#3d3d3d", ash:"#777", fog:"#aaa",
  white:"#f0ede8", accent:"#e8ff00", red:"#ff4d1c", blue:"#00d4ff",
};

const GOALS = [
  { id:"strength",  icon:"🏋️", name:"Muscle & Strength", desc:"Build size & power" },
  { id:"fat-loss",  icon:"🔥", name:"Fat Loss",           desc:"Burn fat, stay lean" },
  { id:"endurance", icon:"🏃", name:"Endurance",          desc:"Stamina & cardio" },
  { id:"mobility",  icon:"🧘", name:"Mobility",           desc:"Move & recover" },
];

const LIBRARY = {
  strength:{
    "Weight Training":[
      {day:"Push Day",exercises:[
        {name:"Barbell Bench Press",sets:"4",reps:"6–8",rest:"2 min"},
        {name:"Incline Dumbbell Press",sets:"3",reps:"8–10",rest:"90s"},
        {name:"Overhead Press",sets:"4",reps:"6–8",rest:"2 min"},
        {name:"Lateral Raises",sets:"3",reps:"12–15",rest:"60s"},
        {name:"Tricep Dips",sets:"3",reps:"10–12",rest:"60s"},
      ]},
      {day:"Pull Day",exercises:[
        {name:"Barbell Deadlift",sets:"4",reps:"5",rest:"3 min"},
        {name:"Weighted Pull-Ups",sets:"4",reps:"6–8",rest:"2 min"},
        {name:"Bent-Over Row",sets:"3",reps:"8–10",rest:"90s"},
        {name:"Face Pulls",sets:"3",reps:"15",rest:"60s"},
        {name:"Barbell Curl",sets:"3",reps:"10",rest:"60s"},
      ]},
      {day:"Leg Day",exercises:[
        {name:"Back Squat",sets:"5",reps:"5",rest:"3 min"},
        {name:"Romanian Deadlift",sets:"3",reps:"8–10",rest:"2 min"},
        {name:"Leg Press",sets:"3",reps:"10–12",rest:"90s"},
        {name:"Walking Lunges",sets:"3",reps:"12 each",rest:"90s"},
        {name:"Calf Raise",sets:"4",reps:"15",rest:"60s"},
      ]},
    ],
    "Bodyweight":[
      {day:"Upper Body",exercises:[
        {name:"Push-Ups",sets:"4",reps:"15–20",rest:"90s"},
        {name:"Pull-Ups",sets:"4",reps:"Max",rest:"2 min"},
        {name:"Pike Push-Ups",sets:"3",reps:"10–12",rest:"90s"},
        {name:"Diamond Push-Ups",sets:"3",reps:"12",rest:"60s"},
        {name:"Inverted Rows",sets:"3",reps:"15",rest:"60s"},
      ]},
      {day:"Lower Body",exercises:[
        {name:"Bulgarian Split Squat",sets:"4",reps:"10 each",rest:"90s"},
        {name:"Single-Leg RDL",sets:"3",reps:"10 each",rest:"90s"},
        {name:"Jump Squats",sets:"3",reps:"15",rest:"60s"},
        {name:"Glute Bridges",sets:"3",reps:"20",rest:"60s"},
        {name:"Calf Raises",sets:"3",reps:"25",rest:"45s"},
      ]},
    ],
  },
  "fat-loss":{
    "HIIT":[
      {day:"Cardio Blast",exercises:[
        {name:"Burpees",sets:"5",reps:"10",rest:"30s"},
        {name:"Mountain Climbers",sets:"5",reps:"30s",rest:"30s"},
        {name:"Jump Squats",sets:"5",reps:"15",rest:"30s"},
        {name:"High Knees",sets:"5",reps:"40s",rest:"20s"},
        {name:"Plank to Push-Up",sets:"4",reps:"10",rest:"30s"},
      ]},
      {day:"Tabata Circuit",exercises:[
        {name:"Kettlebell Swings",sets:"8",reps:"20s on/10s off",rest:"—"},
        {name:"Box Jumps",sets:"8",reps:"20s on/10s off",rest:"—"},
        {name:"Push-Up Variations",sets:"8",reps:"20s on/10s off",rest:"—"},
        {name:"Lateral Shuffles",sets:"8",reps:"20s on/10s off",rest:"—"},
      ]},
    ],
    "Running":[
      {day:"Sprint Intervals",exercises:[
        {name:"Warm-Up Jog",sets:"1",reps:"5 min easy",rest:"—"},
        {name:"Sprint Intervals",sets:"8",reps:"30s sprint / 60s walk",rest:"—"},
        {name:"Tempo Run",sets:"1",reps:"10 min moderate",rest:"—"},
        {name:"Cool-Down Walk",sets:"1",reps:"5 min",rest:"—"},
      ]},
      {day:"Steady State",exercises:[
        {name:"Easy Jog",sets:"1",reps:"5 min",rest:"—"},
        {name:"Steady Run",sets:"1",reps:"25–30 min @ 65% HR",rest:"—"},
        {name:"Cool-Down",sets:"1",reps:"5 min walk",rest:"—"},
      ]},
    ],
  },
  endurance:{
    "Running":[
      {day:"Base Run",exercises:[
        {name:"Easy Jog",sets:"1",reps:"30–40 min @ 60% HR",rest:"—"},
        {name:"Strides",sets:"4",reps:"80m accelerations",rest:"90s"},
      ]},
      {day:"Long Run",exercises:[
        {name:"Long Easy Run",sets:"1",reps:"50–70 min @ 60% HR",rest:"—"},
      ]},
      {day:"Tempo Run",exercises:[
        {name:"Warm-Up",sets:"1",reps:"10 min easy",rest:"—"},
        {name:"Tempo Effort",sets:"1",reps:"20 min at threshold",rest:"—"},
        {name:"Cool-Down",sets:"1",reps:"10 min easy",rest:"—"},
      ]},
    ],
    "HIIT":[
      {day:"Cardio Circuit",exercises:[
        {name:"Rowing Machine",sets:"5",reps:"3 min on / 1 min rest",rest:"—"},
        {name:"Bike Sprint",sets:"5",reps:"1 min max / 2 min easy",rest:"—"},
        {name:"Jump Rope",sets:"3",reps:"2 min",rest:"60s"},
      ]},
    ],
  },
  mobility:{
    "Bodyweight":[
      {day:"Full Body Mobility",exercises:[
        {name:"Cat-Cow Flow",sets:"3",reps:"10 breaths",rest:"—"},
        {name:"World's Greatest Stretch",sets:"3",reps:"5 each side",rest:"—"},
        {name:"Deep Squat Hold",sets:"3",reps:"45s",rest:"30s"},
        {name:"Hip 90/90 Stretch",sets:"3",reps:"45s each side",rest:"—"},
        {name:"Dead Hang",sets:"3",reps:"30–45s",rest:"60s"},
      ]},
      {day:"Recovery Flow",exercises:[
        {name:"Foam Roll — Quads",sets:"1",reps:"90s each",rest:"—"},
        {name:"Foam Roll — Lats",sets:"1",reps:"90s each",rest:"—"},
        {name:"Pigeon Pose",sets:"2",reps:"60s each side",rest:"—"},
        {name:"Supine Twist",sets:"2",reps:"45s each side",rest:"—"},
        {name:"Child's Pose",sets:"2",reps:"60s",rest:"—"},
      ]},
    ],
  },
};

const TYPES = ["Weight Training","Bodyweight","HIIT","Running"];
const DAY_LABELS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

function todayKey(){ return new Date().toISOString().split("T")[0]; }
function fmtDate(d){ return new Date(d).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}); }
function fmtTime(s){ return `${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`; }

async function askClaude(prompt) {
  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "anthropic-dangerous-direct-browser-access": "true",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 300,
        messages: [{ role: "user", content: prompt }],
      }),
    });
    const data = await res.json();
    return data.content?.[0]?.text || "";
  } catch {
    return "";
  }
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Mono:wght@400;500&family=Barlow:wght@400;600;700;800&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
body{background:#080808;color:#f0ede8;font-family:'Barlow',sans-serif;-webkit-font-smoothing:antialiased;}
.app{max-width:480px;margin:0 auto;min-height:100vh;display:flex;flex-direction:column;}
.nav{display:flex;justify-content:space-around;background:#111;border-top:1px solid #2e2e2e;padding:8px 0 14px;position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:480px;z-index:100;}
.nb{display:flex;flex-direction:column;align-items:center;gap:3px;background:none;border:none;color:#777;cursor:pointer;font-family:'DM Mono',monospace;font-size:9px;letter-spacing:.08em;text-transform:uppercase;padding:4px 16px;transition:color .2s;}
.nb.on{color:#e8ff00;}
.nb svg{width:20px;height:20px;}
.hdr{padding:46px 20px 14px;background:#111;border-bottom:1px solid #2e2e2e;position:sticky;top:0;z-index:50;}
.brand{font-family:'DM Mono',monospace;font-size:10px;letter-spacing:.2em;color:#777;text-transform:uppercase;}
.ptitle{font-family:'Bebas Neue',sans-serif;font-size:34px;letter-spacing:.04em;line-height:1.1;color:#f0ede8;}
.ptitle em{color:#e8ff00;font-style:normal;}
.cnt{flex:1;padding:18px 18px 90px;}
.card{background:#1a1a1a;border:1px solid #2e2e2e;border-radius:4px;padding:16px;margin-bottom:12px;}
.card.ya{border-left:3px solid #e8ff00;}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:11px 18px;border:none;border-radius:2px;font-family:'Barlow',sans-serif;font-weight:700;font-size:12px;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;}
.btn.pri{background:#e8ff00;color:#080808;}
.btn.sec{background:#2e2e2e;color:#f0ede8;}
.btn.ful{width:100%;}
.btn.sm{padding:7px 12px;font-size:11px;}
.tag{display:inline-block;padding:2px 7px;border-radius:2px;font-family:'DM Mono',monospace;font-size:10px;letter-spacing:.05em;text-transform:uppercase;}
.tag.y{background:rgba(232,255,0,.12);color:#e8ff00;border:1px solid rgba(232,255,0,.3);}
.tag.g{background:#2e2e2e;color:#777;border:1px solid #3d3d3d;}
input,textarea,select{background:#222;border:1px solid #2e2e2e;border-radius:2px;color:#f0ede8;font-family:'Barlow',sans-serif;font-size:14px;padding:9px 11px;width:100%;outline:none;}
input:focus,textarea:focus,select:focus{border-color:#e8ff00;}
textarea{resize:vertical;min-height:72px;}
select option{background:#222;}
label{font-family:'DM Mono',monospace;font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#777;display:block;margin-bottom:5px;}
.fg{margin-bottom:14px;}
.pbar{height:3px;background:#2e2e2e;border-radius:2px;overflow:hidden;margin-bottom:8px;}
.pfill{height:100%;background:#e8ff00;border-radius:2px;transition:width .4s ease;}
.sgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px;}
.sbox{background:#222;border:1px solid #2e2e2e;border-radius:4px;padding:14px;text-align:center;}
.snum{font-family:'Bebas Neue',sans-serif;font-size:36px;line-height:1;color:#f0ede8;}
.slbl{font-family:'DM Mono',monospace;font-size:9px;letter-spacing:.1em;text-transform:uppercase;color:#777;margin-top:3px;}
.wstrip{display:flex;gap:5px;margin-bottom:18px;}
.wday{flex:1;height:46px;background:#1a1a1a;border:1px solid #2e2e2e;border-radius:3px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;}
.wday.tod{border-color:#e8ff00;}
.wday.don{background:rgba(232,255,0,.1);border-color:#e8ff00;}
.wday span:first-child{font-family:'DM Mono',monospace;font-size:8px;color:#777;}
.wday span:last-child{font-size:13px;}
.exrow{display:flex;align-items:center;gap:10px;padding:11px 0;border-bottom:1px solid #2e2e2e;}
.exnum{font-family:'Bebas Neue',sans-serif;font-size:20px;color:#e8ff00;min-width:26px;}
.exinfo{flex:1;}
.exname{font-weight:600;font-size:14px;margin-bottom:1px;}
.exdet{font-family:'DM Mono',monospace;font-size:10px;color:#777;}
.exchk{width:22px;height:22px;border:2px solid #3d3d3d;border-radius:2px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all .2s;}
.exchk.done{background:#e8ff00;border-color:#e8ff00;}
.logitem{background:#1a1a1a;border:1px solid #2e2e2e;border-radius:4px;padding:14px;margin-bottom:10px;}
.logdate{font-family:'DM Mono',monospace;font-size:10px;color:#777;margin-bottom:5px;}
.logtitle{font-weight:700;font-size:16px;margin-bottom:7px;}
.lognote{font-size:13px;color:#aaa;line-height:1.5;}
.ggrid{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-bottom:18px;}
.gc{background:#1a1a1a;border:2px solid #2e2e2e;border-radius:4px;padding:14px 10px;cursor:pointer;text-align:center;transition:all .2s;}
.gc.sel{border-color:#e8ff00;background:rgba(232,255,0,.05);}
.gcicon{font-size:26px;margin-bottom:6px;}
.gcname{font-weight:700;font-size:13px;margin-bottom:3px;}
.gcdesc{font-size:11px;color:#777;}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px;}
.chip{padding:5px 10px;border-radius:20px;font-size:12px;font-weight:600;cursor:pointer;border:1px solid #2e2e2e;background:#1a1a1a;color:#aaa;transition:all .15s;}
.chip.on{background:#e8ff00;color:#080808;border-color:#e8ff00;}
.aib{background:#222;border:1px solid #2e2e2e;border-radius:4px;padding:14px;margin-bottom:14px;position:relative;}
.aib::before{content:'AI COACH';position:absolute;top:-9px;left:12px;background:#e8ff00;color:#080808;font-family:'DM Mono',monospace;font-size:9px;font-weight:500;padding:1px 6px;border-radius:2px;letter-spacing:.1em;}
.aib p{font-size:13px;line-height:1.7;color:#aaa;}
.timer{font-family:'Bebas Neue',sans-serif;font-size:60px;color:#e8ff00;line-height:1;letter-spacing:.04em;}
.dots{display:flex;gap:5px;justify-content:center;padding:10px;}
.dots span{width:6px;height:6px;background:#e8ff00;border-radius:50%;animation:db 1.2s infinite;}
.dots span:nth-child(2){animation-delay:.2s;}
.dots span:nth-child(3){animation-delay:.4s;}
@keyframes db{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-6px)}}
.row2{display:flex;gap:8px;}
.row2 .btn{flex:1;}
.stitle{font-family:'Bebas Neue',sans-serif;font-size:18px;letter-spacing:.06em;color:#aaa;margin-bottom:10px;}
.empty{text-align:center;padding:48px 20px;color:#777;font-size:14px;}
.divider{height:1px;background:#2e2e2e;margin:14px 0;}
input[type=range]{-webkit-appearance:none;height:3px;background:#2e2e2e;border-radius:2px;padding:0;}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;background:#e8ff00;border-radius:50%;cursor:pointer;}
`;

function IcoHome(){ return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>; }
function IcoBar(){ return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="6" y1="12" x2="18" y2="12"/><rect x="2" y="10" width="4" height="4" rx="1"/><rect x="18" y="10" width="4" height="4" rx="1"/><rect x="4" y="8" width="2" height="8" rx="1"/><rect x="18" y="8" width="2" height="8" rx="1"/></svg>; }
function IcoLog(){ return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>; }
function IcoUser(){ return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>; }
function IcoCheck(){ return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>; }
function IcoPlus(){ return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>; }
function IcoTrash(){ return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>; }
function IcoAI(){ return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/></svg>; }

// ── SCREENS ───────────────────────────────────────────────────────────────────

function Home({ profile, logs, go }) {
  const today = new Date();
  const thisWeek = logs.filter(l => (today - new Date(l.date)) / 86400000 < 7).length;
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - 6 + i);
    const k = d.toISOString().split("T")[0];
    return { lbl: DAY_LABELS[d.getDay()], k, isToday: i === 6, done: logs.some(l => l.date === k) };
  });
  const goal = GOALS.find(g => g.id === profile.goal);

  return (<>
    <div className="hdr">
      <div className="brand">Reform Lab</div>
      <div className="ptitle">DASHBOARD</div>
    </div>
    <div className="cnt">
      {profile.name && <p style={{ marginBottom: 14, fontSize: 14, color: "#777" }}>Welcome back, <strong style={{ color: "#f0ede8" }}>{profile.name}</strong></p>}
      <div className="wstrip">
        {week.map(d => (
          <div key={d.k} className={`wday${d.isToday ? " tod" : ""}${d.done ? " don" : ""}`}>
            <span>{d.lbl}</span><span>{d.done ? "✓" : d.isToday ? "●" : "·"}</span>
          </div>
        ))}
      </div>
      <div className="sgrid">
        <div className="sbox"><div className="snum" style={{ color: "#e8ff00" }}>{thisWeek}</div><div className="slbl">This Week</div></div>
        <div className="sbox"><div className="snum">{logs.length}</div><div className="slbl">Total Sessions</div></div>
      </div>
      {goal && (
        <div className="card ya" style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 10, fontFamily: "'DM Mono',monospace", color: "#777", letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 5 }}>Current Goal</div>
          <div style={{ fontWeight: 700, fontSize: 18 }}>{goal.icon} {goal.name}</div>
          {profile.workoutType && <div style={{ marginTop: 6 }}><span className="tag g">{profile.workoutType}</span></div>}
        </div>
      )}
      <button className="btn pri ful" style={{ padding: "15px", marginBottom: 18 }} onClick={() => go("workout")}>
        <IcoBar /> Start Today's Workout
      </button>
      {logs.length > 0 && <>
        <div className="stitle">Recent Activity</div>
        {[...logs].reverse().slice(0, 3).map((l, i) => {
          const g = GOALS.find(x => x.id === l.goal);
          return (
            <div key={i} className="logitem">
              <div className="logdate">{fmtDate(l.date)}{l.duration ? ` · ${Math.floor(l.duration / 60)}min` : ""}</div>
              <div className="logtitle">{l.workoutName}</div>
              {g && <span className="tag y">{g.icon} {g.name}</span>}
              {l.exercises && l.exercises.length > 0 && <span className="tag g" style={{ marginLeft: 4 }}>{l.exercises.filter(e => e.done).length}/{l.exercises.length} done</span>}
              {l.note && <div className="lognote" style={{ marginTop: 8 }}>"{l.note}"</div>}
            </div>
          );
        })}
      </>}
      {logs.length === 0 && <div className="empty"><div style={{ fontSize: 40, marginBottom: 10 }}>⚡</div><p>No sessions yet.<br />Hit Start to log your first workout.</p></div>}
    </div>
  </>);
}

function Workout({ profile, onLog }) {
  const [goal, setGoal] = useState(profile.goal || null);
  const [type, setType] = useState(profile.workoutType || null);
  const [active, setActive] = useState(null);
  const [chk, setChk] = useState({});
  const [note, setNote] = useState("");
  const [secs, setSecs] = useState(0);
  const [running, setRunning] = useState(false);
  const [aiTip, setAiTip] = useState("");
  const [aiLoad, setAiLoad] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (running) timerRef.current = setInterval(() => setSecs(s => s + 1), 1000);
    else clearInterval(timerRef.current);
    return () => clearInterval(timerRef.current);
  }, [running]);

  const availTypes = goal && LIBRARY[goal] ? Object.keys(LIBRARY[goal]) : TYPES;
  const workouts = (goal && type && LIBRARY[goal]?.[type]) ||
    (goal && LIBRARY[goal] ? LIBRARY[goal][Object.keys(LIBRARY[goal])[0]] : []);

  function start(w) { setActive(w); setChk({}); setNote(""); setAiTip(""); setSecs(0); setRunning(true); }
  function toggle(i) { setChk(c => ({ ...c, [i]: !c[i] })); }

  async function getTip() {
    setAiLoad(true); setAiTip("");
    const goalName = GOALS.find(g => g.id === goal)?.name || "fitness";
    const tip = await askClaude(`You are a coach for Reform Lab fitness. Give one sharp practical tip (2 sentences max) for a ${active.day} workout focused on ${goalName}. Be direct and motivational.`);
    setAiTip(tip || "Focus on form. Leave ego at the door."); setAiLoad(false);
  }

  function finish() {
    setRunning(false);
    const exs = active.exercises.map((e, i) => ({ ...e, done: !!chk[i] }));
    onLog({ workoutName: active.day, exercises: exs, note, duration: secs, goal, type });
    setActive(null);
  }

  const doneN = Object.values(chk).filter(Boolean).length;
  const totalN = active?.exercises?.length || 0;

  if (active) return (<>
    <div className="hdr">
      <div className="brand">Reform Lab</div>
      <div className="ptitle">{active.day} <em>LIVE</em></div>
    </div>
    <div className="cnt">
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 12 }}>
        <div className="timer">{fmtTime(secs)}</div>
        <button className="btn sec sm" onClick={() => setRunning(r => !r)}>{running ? "⏸ Pause" : "▶ Go"}</button>
      </div>
      <div className="pbar"><div className="pfill" style={{ width: `${totalN ? (doneN / totalN) * 100 : 0}%` }} /></div>
      <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 10, color: "#777", marginBottom: 14 }}>{doneN} / {totalN} COMPLETE</div>
      {!aiTip && !aiLoad && <button className="btn sec sm" style={{ marginBottom: 14 }} onClick={getTip}><IcoAI /> AI Tip</button>}
      {aiLoad && <div className="aib"><div className="dots"><span /><span /><span /></div></div>}
      {aiTip && <div className="aib"><p>{aiTip}</p></div>}
      {active.exercises.map((ex, i) => (
        <div key={i} className="exrow">
          <div className="exnum">{String(i + 1).padStart(2, "0")}</div>
          <div className="exinfo">
            <div className="exname" style={{ textDecoration: chk[i] ? "line-through" : "none", color: chk[i] ? "#777" : "#f0ede8" }}>{ex.name}</div>
            <div className="exdet">{ex.sets}×{ex.reps} · {ex.rest}</div>
          </div>
          <div className={`exchk${chk[i] ? " done" : ""}`} onClick={() => toggle(i)}>{chk[i] && <IcoCheck />}</div>
        </div>
      ))}
      <div className="divider" />
      <div className="fg">
        <label>Session Notes</label>
        <textarea placeholder="How was it? PRs, how you felt..." value={note} onChange={e => setNote(e.target.value)} />
      </div>
      <div className="row2">
        <button className="btn sec" onClick={() => { setRunning(false); setActive(null); }}>Cancel</button>
        <button className="btn pri" onClick={finish}>Finish & Log</button>
      </div>
    </div>
  </>);

  return (<>
    <div className="hdr">
      <div className="brand">Reform Lab</div>
      <div className="ptitle">WORKOUTS</div>
    </div>
    <div className="cnt">
      <div className="stitle">Goal</div>
      <div className="ggrid">
        {GOALS.map(g => (
          <div key={g.id} className={`gc${goal === g.id ? " sel" : ""}`} onClick={() => { setGoal(g.id); setType(null); }}>
            <div className="gcicon">{g.icon}</div>
            <div className="gcname">{g.name}</div>
            <div className="gcdesc">{g.desc}</div>
          </div>
        ))}
      </div>
      {goal && <>
        <div className="stitle">Type</div>
        <div className="chips">
          {availTypes.map(t => <div key={t} className={`chip${type === t ? " on" : ""}`} onClick={() => setType(t)}>{t}</div>)}
        </div>
      </>}
      {goal && workouts.length > 0 && <>
        <div className="stitle">Program</div>
        {workouts.map((w, i) => (
          <div key={i} className="card ya" style={{ marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{w.day}</div>
              <span className="tag y">{w.exercises.length} ex</span>
            </div>
            {w.exercises.slice(0, 3).map((e, j) => <div key={j} style={{ fontSize: 13, color: "#aaa", marginBottom: 2 }}>· {e.name}</div>)}
            {w.exercises.length > 3 && <div style={{ fontSize: 12, color: "#777", marginBottom: 8 }}>+{w.exercises.length - 3} more</div>}
            <button className="btn pri sm" style={{ marginTop: 8 }} onClick={() => start(w)}>Start</button>
          </div>
        ))}
      </>}
      {!goal && <div className="empty"><div style={{ fontSize: 36, marginBottom: 10 }}>🏋️</div><p>Select a goal to see your program.</p></div>}
    </div>
  </>);
}

function Log({ logs, onDel, onAdd }) {
  const [filter, setFilter] = useState("all");
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ workoutName: "", note: "", goal: "", date: todayKey() });
  const filtered = filter === "all" ? logs : logs.filter(l => l.goal === filter);

  function save() {
    if (!form.workoutName.trim()) return;
    onAdd({ ...form, exercises: [] });
    setForm({ workoutName: "", note: "", goal: "", date: todayKey() });
    setAdding(false);
  }

  return (<>
    <div className="hdr">
      <div className="brand">Reform Lab</div>
      <div className="ptitle">TRAINING <em>LOG</em></div>
    </div>
    <div className="cnt">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <div className="chips" style={{ margin: 0 }}>
          {[{ id: "all", lbl: "All" }, ...GOALS.map(g => ({ id: g.id, lbl: g.icon }))].map(f => (
            <div key={f.id} className={`chip${filter === f.id ? " on" : ""}`} onClick={() => setFilter(f.id)}>{f.lbl}</div>
          ))}
        </div>
        <button className="btn sec sm" onClick={() => setAdding(a => !a)}><IcoPlus /></button>
      </div>
      {adding && (
        <div className="card" style={{ marginBottom: 14 }}>
          <div style={{ fontWeight: 700, marginBottom: 12 }}>Manual Entry</div>
          <div className="fg"><label>Session Name</label><input value={form.workoutName} onChange={e => setForm(f => ({ ...f, workoutName: e.target.value }))} placeholder="e.g. Morning Run" /></div>
          <div className="fg"><label>Date</label><input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} /></div>
          <div className="fg"><label>Goal</label>
            <select value={form.goal} onChange={e => setForm(f => ({ ...f, goal: e.target.value }))}>
              <option value="">— None —</option>
              {GOALS.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
            </select>
          </div>
          <div className="fg"><label>Notes</label><textarea value={form.note} onChange={e => setForm(f => ({ ...f, note: e.target.value }))} placeholder="How was the session?" /></div>
          <div className="row2">
            <button className="btn sec" onClick={() => setAdding(false)}>Cancel</button>
            <button className="btn pri" onClick={save}>Save</button>
          </div>
        </div>
      )}
      {filtered.length === 0 && <div className="empty"><div style={{ fontSize: 36, marginBottom: 10 }}>📋</div><p>No sessions logged yet.</p></div>}
      {[...filtered].reverse().map((l, i) => {
        const g = GOALS.find(x => x.id === l.goal);
        const done = l.exercises?.filter(e => e.done).length || 0;
        const tot = l.exercises?.length || 0;
        const realIdx = logs.length - 1 - (logs.length - 1 - filtered.indexOf(filtered[filtered.length - 1 - i]));
        return (
          <div key={i} className="logitem">
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div>
                <div className="logdate">{fmtDate(l.date)}{l.duration ? ` · ${Math.floor(l.duration / 60)}min` : ""}</div>
                <div className="logtitle">{l.workoutName}</div>
              </div>
              <button style={{ background: "none", border: "none", color: "#3d3d3d", cursor: "pointer" }} onClick={() => onDel(logs.indexOf(l))}><IcoTrash /></button>
            </div>
            <div className="chips" style={{ margin: "8px 0 6px" }}>
              {g && <span className="tag y">{g.icon} {g.name}</span>}
              {l.type && <span className="tag g" style={{ marginLeft: 4 }}>{l.type}</span>}
              {tot > 0 && <span className="tag y" style={{ marginLeft: 4 }}>{done}/{tot}</span>}
            </div>
            {tot > 0 && <div className="pbar"><div className="pfill" style={{ width: `${(done / tot) * 100}%` }} /></div>}
            {l.note && <div className="lognote">"{l.note}"</div>}
          </div>
        );
      })}
    </div>
  </>);
}

function Profile({ profile, onSave }) {
  const [form, setForm] = useState({ ...profile });
  const [saved, setSaved] = useState(false);
  const [aiPlan, setAiPlan] = useState("");
  const [aiLoad, setAiLoad] = useState(false);

  function save() { onSave(form); setSaved(true); setTimeout(() => setSaved(false), 2000); }

  async function getPlan() {
    if (!form.goal) return;
    setAiLoad(true); setAiPlan("");
    const goalName = GOALS.find(g => g.id === form.goal)?.name;
    const plan = await askClaude(`You are a coach for Reform Lab. Write a personalised 3-sentence training overview for: Name: ${form.name || "Athlete"}, Goal: ${goalName}, Type: ${form.workoutType || "mixed"}, Level: ${form.experience || "intermediate"}, Days/week: ${form.daysPerWeek || 4}. Be direct, practical, motivating.`);
    setAiPlan(plan || "Stay consistent. Progress compounds."); setAiLoad(false);
  }

  return (<>
    <div className="hdr">
      <div className="brand">Reform Lab</div>
      <div className="ptitle">PROFILE</div>
    </div>
    <div className="cnt">
      <div className="fg"><label>Name</label><input value={form.name || ""} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Your name" /></div>
      <div className="stitle">Primary Goal</div>
      <div className="ggrid">
        {GOALS.map(g => (
          <div key={g.id} className={`gc${form.goal === g.id ? " sel" : ""}`} onClick={() => setForm(f => ({ ...f, goal: g.id }))}>
            <div className="gcicon">{g.icon}</div><div className="gcname">{g.name}</div><div className="gcdesc">{g.desc}</div>
          </div>
        ))}
      </div>
      <div className="fg"><label>Preferred Type</label>
        <select value={form.workoutType || ""} onChange={e => setForm(f => ({ ...f, workoutType: e.target.value }))}>
          <option value="">— Select —</option>
          {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>
      <div className="fg"><label>Experience</label>
        <select value={form.experience || ""} onChange={e => setForm(f => ({ ...f, experience: e.target.value }))}>
          <option value="">— Select —</option>
          <option value="beginner">Beginner (0–1 yr)</option>
          <option value="intermediate">Intermediate (1–3 yrs)</option>
          <option value="advanced">Advanced (3+ yrs)</option>
        </select>
      </div>
      <div className="fg">
        <label>Training Days / Week: {form.daysPerWeek || 4}</label>
        <input type="range" min="2" max="7" value={form.daysPerWeek || 4} onChange={e => setForm(f => ({ ...f, daysPerWeek: +e.target.value }))} />
      </div>
      <button className="btn pri ful" style={{ marginBottom: 10 }} onClick={save}>{saved ? "✓ Saved" : "Save Profile"}</button>
      <button className="btn sec ful" style={{ marginBottom: 18 }} onClick={getPlan} disabled={!form.goal}><IcoAI /> Get AI Plan</button>
      {aiLoad && <div className="aib"><div className="dots"><span /><span /><span /></div></div>}
      {aiPlan && <div className="aib"><p>{aiPlan}</p></div>}
    </div>
  </>);
}

// ── ROOT ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("home");
  const [profile, setProfile] = useState({ name: "", goal: "strength", workoutType: "Weight Training", experience: "intermediate", daysPerWeek: 4 });
  const [logs, setLogs] = useState([]);

  function logWorkout(entry) { setLogs(l => [...l, { ...entry, date: todayKey() }]); setTab("home"); }
  function delLog(i) { setLogs(l => l.filter((_, j) => j !== i)); }
  function addLog(entry) { setLogs(l => [...l, entry]); }

  const tabs = [
    { id: "home", lbl: "Home", ico: <IcoHome /> },
    { id: "workout", lbl: "Workout", ico: <IcoBar /> },
    { id: "log", lbl: "Log", ico: <IcoLog /> },
    { id: "profile", lbl: "Profile", ico: <IcoUser /> },
  ];

  return (<>
    <style>{css}</style>
    <div className="app">
      {tab === "home" && <Home profile={profile} logs={logs} go={setTab} />}
      {tab === "workout" && <Workout profile={profile} onLog={logWorkout} />}
      {tab === "log" && <Log logs={logs} onDel={delLog} onAdd={addLog} />}
      {tab === "profile" && <Profile profile={profile} onSave={setProfile} />}
      <nav className="nav">
        {tabs.map(t => (
          <button key={t.id} className={`nb${tab === t.id ? " on" : ""}`} onClick={() => setTab(t.id)}>
            {t.ico}{t.lbl}
          </button>
        ))}
      </nav>
    </div>
  </>);
}