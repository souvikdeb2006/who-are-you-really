const SIG="Crafted by Souvik Debnath";
const $=s=>document.querySelector(s);
const ST={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){toast("Could not save: browser storage is blocked.")}}};
function toast(m){const t=document.createElement("div");t.className="toast";t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),2400)}

// Scoring: option position = category. A,B,C,D map to the four categories in order, and the most-chosen category wins.
const TESTS=[
{id:"ie",title:"Are You an Introvert or Extrovert?",desc:"Where do you recharge, and how do you connect?",cats:["Inner Explorer","Quiet Connector","Open Orbit","Social Spark"],
qs:[["After a long week, your ideal evening is…","A solo project in silence","A call with one close friend","Dinner with a few friends","A lively gathering with new faces"],
["In a room full of strangers, you usually…","Observe first, speak later","Find one person to talk to","Join in after a few minutes","Introduce yourself to everyone"],
["Your best ideas arrive when you’re…","Alone with a notebook","Walking and talking with a friend","Brainstorming in a small team","Bouncing thoughts around a crowd"],
["An unexpected phone call comes in. You…","Let it ring and text back","Answer if it’s someone close","Pick up, happy to chat","Answer instantly and talk for ages"],
["Your dream weekend trip is…","A quiet cabin by a lake","A small trip with one friend","A group trip with a loose plan","A festival with thousands of people"],
["In meetings, you tend to…","Prepare and speak when needed","Share ideas in side chats","Speak up fairly often","Think out loud as you go"],
["You recharge best by…","Hours of uninterrupted alone time","Deep one-on-one conversation","A mix of company and quiet","Being around energetic people"],
["You make new friends…","Slowly, through shared interests","Through one mutual friend","Through clubs and activities","Almost anywhere, any time"],
["When something great happens, you…","Savor it quietly","Tell one person","Tell a handful of friends","Plan a celebration"],
["A pause in conversation feels…","Perfectly comfortable","Fine for a little while","A bit awkward","Like a chance to jump in"]],
res:[
{t:"The Inner Explorer",d:"Your richest world is the one inside your head. You think deeply, value solitude, and bring depth to the few things you commit to.",s:"Focus, depth, independence",g:"Reaching out before you feel fully ready",th:"Reflective and detail-oriented",so:"Prefers small circles and meaningful talks",cr:"Works best alone, then shares polished ideas",ac:"Journaling, long reads, a solo creative project"},
{t:"The Quiet Connector",d:"You lean inward but enjoy real closeness. One honest conversation can energize you more than a crowded party.",s:"Listening, loyalty, warmth",g:"Voicing opinions in larger groups",th:"Thoughtful, people-aware",so:"Deep one-on-one bonds",cr:"Sparks flow in pairs and small teams",ac:"Walk-and-talk dates, book clubs, mentoring"},
{t:"The Open Orbit",d:"You move comfortably between company and quiet. People find you approachable, and you know when to step back.",s:"Adaptability, balance, social ease",g:"Protecting your own recharge time",th:"Flexible, situational",so:"Warm in groups, selective when tired",cr:"Draws ideas from both conversation and solitude",ac:"Hosting small dinners, mixing solo and group hobbies"},
{t:"The Social Spark",d:"Energy grows when it’s shared. You think out loud, bring people together, and make rooms feel alive.",s:"Enthusiasm, networking, momentum",g:"Making space for stillness and listening",th:"Fast, interactive, talks things through",so:"Outgoing and inclusive",cr:"Collaborative, high-energy brainstorming",ac:"Organizing meetups, team sports, public speaking"}]},
{id:"dm",title:"What Is Your Decision-Making Style?",desc:"How do you weigh options and commit?",cats:["Analyst","Intuitive","Collaborator","Decisive Doer"],
qs:[["Facing a big life choice, you first…","List pros and cons","Check what your gut says","Ask people you trust","Pick a direction and begin"],
["When key information is missing, you…","Research until it’s clear","Sense which option feels right","Ask others how they see it","Decide with what you have"],
["Buying a new laptop, you…","Build a comparison sheet","Choose the one that feels right","Ask friends what they use","Buy the first good match"],
["After a decision goes wrong, you…","Review which data you missed","Notice what your instinct flagged","Talk it through with someone","Fix it and keep moving"],
["With a deadline close, you…","Re-check the options once more","Trust your first instinct","Get a quick second opinion","Commit right now"],
["In a group disagreement, you…","Lay out the facts","Read the mood and nudge gently","Make sure everyone is heard","Propose a plan and go"],
["Choosing a career path, you weigh…","Long-term outcomes and numbers","What excites you most","Who it will affect","The clearest next step"],
["Reading a restaurant menu, you…","Read every item carefully","Order whatever calls to you","Ask what others are getting","Order within thirty seconds"],
["Facing a risk, you…","Estimate the odds","Feel whether it’s right","Share the risk with others","Accept it and act"],
["The advice you’d give yourself is…","Think it through","Trust yourself","Ask around","Just start"]],
res:[
{t:"The Analyst",d:"You trust evidence. Your choices are well-reasoned, and others rely on you to spot what everyone missed.",s:"Rigor, foresight, fairness",g:"Letting “good enough” be enough",th:"Systematic and logical",so:"Calm, precise, sometimes reserved",cr:"Creative within clear constraints",ac:"Puzzle games, data hobbies, planning a trip in detail"},
{t:"The Intuitive",d:"You read patterns that are hard to explain. Your instincts often arrive before your reasons do.",s:"Pattern sense, speed, empathy",g:"Checking hunches against facts",th:"Holistic and felt",so:"Perceptive, attuned to mood",cr:"Highly imaginative and associative",ac:"Free writing, sketching, improvisation"},
{t:"The Collaborator",d:"You make better choices with other minds in the room, and you make others feel included in them.",s:"Diplomacy, listening, buy-in",g:"Trusting your own call when others disagree",th:"Perspective-seeking",so:"Inclusive and supportive",cr:"Builds ideas through conversation",ac:"Group projects, volunteering, facilitating discussions"},
{t:"The Decisive Doer",d:"You value momentum. You decide, learn from reality, and adjust, which keeps people and projects moving.",s:"Action, clarity, resilience",g:"Pausing when stakes are high",th:"Practical and direct",so:"Confident, energizing",cr:"Learns by prototyping",ac:"Starting small experiments, leading a short sprint"}]}];
const DAILY=[["Which would you rather master?","Silence","Storytelling","Strategy","Courage"],["A free day appears. You…","Learn something","Meet someone","Make something","Rest completely"],["Your strongest trait is…","Curiosity","Kindness","Discipline","Humor"],["What do you notice first in a room?","The mood","The details","The people","The exits"],["Which reward feels best?","Being understood","Being respected","Being free","Being useful"],["When stuck, you…","Take a walk","Break it down","Ask for help","Sleep on it"],["You’d most like to be known for…","Wisdom","Generosity","Originality","Reliability"]];
const TT=[["Sunrise","Midnight"],["Plan everything","Wing it"],["Mountains","Ocean"],["Be understood","Be admired"],["Rewrite the past","Preview the future"]];

let S={v:"home",q:null,r:null};
const app=$("#app");
const pct=(a,t)=>a.map(n=>Math.round(n/t*100));
const day=()=>new Date().toISOString().slice(0,10);

function render(){
 document.querySelectorAll(".nb").forEach(b=>b.classList.toggle("on",b.dataset.v===S.v));
 app.innerHTML=({home,tests,play,mine,about,quiz,result}[S.v]||home)();
 scrollTo(0,0);
}
function testCard(t,i){return `<div class="card"><h3>${t.title}</h3><p class="mu">${t.desc}</p><p class="tag">${t.qs.length} questions · ${t.cats.length} possible profiles</p><button class="btn p" data-a="start" data-i="${i}">Take this test</button></div>`}
function home(){return `<section class="hero"><div><h1>WHO ARE YOU REALLY?</h1><p class="sub">Your personality is more than what the world sees. Discover what lies beneath.</p><div class="row"><button class="btn p" data-a="start" data-i="0">Start Discovering</button><button class="btn" data-a="go" data-v="tests">Explore Quizzes</button></div></div><div class="orbw" aria-hidden="true"><div class="orb"><i></i><i></i></div></div></section>
<section class="sec"><h2>Featured tests</h2><div class="grid">${TESTS.map(testCard).join("")}</div></section>
<section class="sec"><h2>Today’s question</h2><div class="card"><p class="mu">One short question a day. Answer it in the Play section.</p><button class="btn" data-a="go" data-v="play">Answer today’s question</button></div></section>
<section class="sec"><h2>How it works</h2><div class="grid"><div class="card"><h3>1. Answer honestly</h3><p class="mu">Pick the option closest to what you’d really do.</p></div><div class="card"><h3>2. See your scores</h3><p class="mu">Each answer counts toward one profile. Your result shows every profile’s share.</p></div><div class="card"><h3>3. Keep and compare</h3><p class="mu">Save results on this device and compare codes with a friend who chooses to share.</p></div></div></section>`}
function tests(){return `<section class="sec"><h2>Personality tests</h2><div class="grid">${TESTS.map(testCard).join("")}</div></section>`}
function quiz(){const Q=S.q,t=TESTS[Q.t],n=t.qs.length,q=t.qs[Q.i];
 return `<section class="sec"><p class="tag">${t.title}</p><div class="bar pr" role="progressbar" aria-valuenow="${Q.i+1}" aria-valuemax="${n}"><b style="width:${(Q.i+1)/n*100}%"></b></div><div class="card q" key="${Q.i}"><p class="tag">Question ${Q.i+1} of ${n}</p><h2>${q[0]}</h2>${q.slice(1).map((o,k)=>`<button class="opt ${Q.a[Q.i]===k?"sel":""}" data-a="pick" data-k="${k}">${o}</button>`).join("")}</div>
 <div class="row"><button class="btn" data-a="prev" ${Q.i?"":"disabled"}>Previous</button><button class="btn p" data-a="next" ${Q.a[Q.i]==null?"disabled":""}>${Q.i===n-1?"See my result":"Next"}</button><button class="btn" data-a="start" data-i="${Q.t}">Restart</button></div></section>`}
function viz(t,sc){const tot=sc.reduce((a,b)=>a+b,0)||1,p=pct(sc,tot);return t.cats.map((c,i)=>`<div style="margin:10px 0"><div style="display:flex;justify-content:space-between"><span>${c}</span><span class="mu">${p[i]}%</span></div><div class="bar"><b style="width:${p[i]}%"></b></div></div>`).join("")}
function result(){const R=S.r,t=TESTS[R.t],top=R.sc.indexOf(Math.max(...R.sc)),x=t.res[top];
 return `<section class="sec res"><div class="card"><p class="tag">${t.title}</p><h2>${x.t}</h2><p>${x.d}</p><h3>Your score breakdown</h3>${viz(t,R.sc)}<dl><dt>Strengths</dt><dd>${x.s}</dd><dt>Possible growth areas</dt><dd>${x.g}</dd><dt>Thinking style</dt><dd>${x.th}</dd><dt>Social interaction style</dt><dd>${x.so}</dd><dt>Creativity profile</dt><dd>${x.cr}</dd><dt>Suggested activities</dt><dd>${x.ac}</dd></dl><p class="tag">A playful reflection tool, not a clinical or scientific label. Your answers on another day may differ.</p><p class="sig">${SIG}</p></div></section>
 <div class="row"><button class="btn p" data-a="share">Share result</button><button class="btn" data-a="pdf">Download as PDF</button><button class="btn" data-a="start" data-i="${R.t}">Retake test</button><button class="btn" data-a="go" data-v="mine">My collection</button></div>`}
function play(){const ch=ST.get("tt",{}),i=ST.get("ttI",0)%TT.length,p=TT[i],di=Math.floor(Date.now()/864e5)%DAILY.length,dq=DAILY[di],dh=ST.get("daily",[]),td=dh.find(d=>d.date===day());
 return `<section class="sec"><h2>This or That</h2><div class="card"><p class="tag">Pair ${i+1} of ${TT.length}</p><div class="row"><button class="btn p" data-a="tt" data-s="0">${p[0]}</button><button class="btn p" data-a="tt" data-s="1">${p[1]}</button></div><p class="tag">You’ve made ${Object.keys(ch).length} choices on this device. Community vote counts need a backend, so none are shown.</p></div></section>
 <section class="sec"><h2>Daily question</h2><div class="card"><h3>${dq[0]}</h3>${td?`<p>Today you chose <b>${td.a}</b>. A new question arrives tomorrow.</p>`:dq.slice(1).map((o,k)=>`<button class="opt" data-a="daily" data-k="${k}">${o}</button>`).join("")}<p class="tag">${dh.length} day${dh.length===1?"":"s"} answered. No streak pressure.</p></div></section>`}
function mine(){const L=ST.get("res",[]);
 return `<section class="sec"><h2>My collection</h2>${L.length?`<div class="grid">${L.map((r,i)=>{const t=TESTS[r.t];return `<div class="card"><h3>${t.res[r.sc.indexOf(Math.max(...r.sc))].t}</h3><p class="tag">${t.title}<br>${r.date}</p><div class="row"><button class="btn" data-a="open" data-i="${i}">View</button><button class="btn" data-a="code" data-i="${i}">Copy share code</button><button class="btn" data-a="del" data-i="${i}">Delete</button></div></div>`}).join("")}</div>`:`<p class="mu">No saved results yet. Take a test and it will appear here.</p><button class="btn p" data-a="go" data-v="tests">Choose a test</button>`}</section>
 <section class="sec"><h2>Compare with a friend</h2><div class="card"><p class="mu">Friends share a code only if they choose to. Paste one here to see both profiles side by side.</p><textarea id="fc" aria-label="Friend’s share code" placeholder="Paste a share code"></textarea><div class="row"><button class="btn p" data-a="cmp">Compare</button></div><div id="cmp"></div></div></section>`}
function about(){return `<section class="sec"><h2>About</h2><div class="card"><p>WHO ARE YOU REALLY? is a set of reflective personality experiences. Each answer you pick adds one point to one profile; the profile with the most points is your result, and every profile’s share is shown.</p><p class="mu">Guest mode only: accounts, a cloud dashboard, and community voting require a backend, which this version doesn’t include. All data stays in your browser’s local storage.</p><p class="sig">${SIG}</p></div></section>`}

function finish(){const Q=S.q,t=TESTS[Q.t],sc=[0,0,0,0];Q.a.forEach(k=>sc[k]++);
 const r={t:Q.t,sc,date:new Date().toLocaleDateString()};const L=ST.get("res",[]);L.unshift(r);ST.set("res",L.slice(0,50));S.r=r;S.v="result";render()}
function shareText(r){const t=TESTS[r.t],x=t.res[r.sc.indexOf(Math.max(...r.sc))];return `My result for “${t.title}”: ${x.t}. ${SIG}`}
async function copy(s,m){try{await navigator.clipboard.writeText(s);toast(m)}catch(e){prompt("Copy this:",s)}}

document.addEventListener("click",async e=>{const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a,Q=S.q;
 if(a==="go"){S.v=b.dataset.v;render()}
 else if(a==="theme"){const h=document.documentElement;h.dataset.theme=h.dataset.theme==="dark"?"light":"dark";ST.set("theme",h.dataset.theme)}
 else if(a==="start"){S.q={t:+b.dataset.i,i:0,a:[]};S.v="quiz";render()}
 else if(a==="pick"){Q.a[Q.i]=+b.dataset.k;render()}
 else if(a==="prev"){Q.i--;render()}
 else if(a==="next"){Q.i===TESTS[Q.t].qs.length-1?finish():(Q.i++,render())}
 else if(a==="share"){const s=shareText(S.r);if(navigator.share){try{await navigator.share({title:"WHO ARE YOU REALLY?",text:s})}catch(x){}}else copy(s,"Result copied")}
 else if(a==="pdf"){toast("Choose “Save as PDF” in the print dialog");setTimeout(print,600)}
 else if(a==="tt"){const c=ST.get("tt",{}),i=ST.get("ttI",0);c[i]=+b.dataset.s;ST.set("tt",c);ST.set("ttI",i+1);render()}
 else if(a==="daily"){const h=ST.get("daily",[]),di=Math.floor(Date.now()/864e5)%DAILY.length;h.push({date:day(),a:DAILY[di][+b.dataset.k+1]});ST.set("daily",h);render()}
 else if(a==="open"){S.r=ST.get("res",[])[+b.dataset.i];S.v="result";render()}
 else if(a==="del"){const L=ST.get("res",[]);L.splice(+b.dataset.i,1);ST.set("res",L);render()}
 else if(a==="code"){const r=ST.get("res",[])[+b.dataset.i];copy(btoa(JSON.stringify({t:r.t,sc:r.sc})),"Share code copied. Send it only to people you trust.")}
 else if(a==="cmp"){const out=$("#cmp");try{const f=JSON.parse(atob($("#fc").value.trim())),L=ST.get("res",[]).find(r=>r.t===f.t);
  if(!TESTS[f.t]||f.sc.length!==4)throw 0;if(!L){out.innerHTML=`<p>Take “${TESTS[f.t].title}” first, then compare.</p>`;return}
  const t=TESTS[f.t],fs=f.sc.map(Number);out.innerHTML=`<h3>${t.title}</h3><div class="grid"><div><h3>You</h3>${viz(t,L.sc)}</div><div><h3>Friend</h3>${viz(t,fs)}</div></div>`}catch(x){out.innerHTML="<p>That code isn’t valid. Ask your friend to copy it again.</p>"}}
});

// ambient particles (skipped for reduced motion)
(function(){const c=$("#fx"),x=c.getContext("2d");if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;let w,h,P=[];
 const rs=()=>{w=c.width=innerWidth;h=c.height=innerHeight};rs();addEventListener("resize",rs);
 for(let i=0;i<50;i++)P.push({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.8+.4,v:Math.random()*.25+.05,h:Math.random()>.5?265:320});
 (function f(){x.clearRect(0,0,w,h);P.forEach(p=>{p.y-=p.v;if(p.y<0){p.y=h;p.x=Math.random()*w}x.fillStyle=`hsla(${p.h},90%,70%,.5)`;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()});requestAnimationFrame(f)})()})();

document.documentElement.dataset.theme=ST.get("theme","dark");
render();
