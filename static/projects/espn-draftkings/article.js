{
const D=window.GM_DATA;
const MB=(document.currentScript&&document.currentScript.src||"").replace(/article\.js.*$/,"")+"media/";
const $=id=>document.getElementById(id)||{style:{}};
const NAMES={ticker:"Ticker",sign:"Signs and set pieces",graphic:"Studio graphics",talk:"Spoken mentions",commercial:"Commercials"};
const KEYS=Object.keys(NAMES);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=n=>n.toLocaleString("en-US");
const lg=KEYS.map(k=>`<span><i style="background:var(--${k})"></i>${k=="ticker"?"Ticker credits":NAMES[k]}</span>`).join("");
$("legend").innerHTML=`<span style="font-weight:700">DraftKings:</span>`+lg+`<span><i style="background:var(--other)"></i>Other gambling, including ticker odds</span>`;
$("dklegend").innerHTML=lg;
const mmss=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`;
$("strips").innerHTML=D.dk.strips.map(s=>`<div class="strip"><div class="top"><span><b>${esc(s.label)}</b> <em>${esc(s.when)}</em></span><strong>${s.dk}<small>DraftKings moments in this hour, of ${s.all} gambling moments</small></strong></div><div class="lane">${s.events.filter(e=>!e[3]).concat(s.events.filter(e=>e[3])).map(([a,b,x,k])=>`<i style="left:${a/36}%;width:${Math.max(b-a,1)/36}%;background:var(--${k?x:"other"})"></i>`).join("")}</div><div class="axis"><span style="left:0">0 min</span><span style="left:25%">15</span><span style="left:50%">30</span><span style="left:75%">45</span><span style="left:100%">60</span></div></div>`).join("");
const DKN={graphic:"Studio graphics",ticker:"Ticker credits",sign:"Signs and set pieces",talk:"Spoken mentions",commercial:"Commercials"},DKO=["graphic","ticker","sign","talk","commercial"],dkt=DKO.reduce((a,k)=>a+D.dk.by_exposure[k],0);
{const R=D.rec,el=document.getElementById("rec");
if(el&&R){const RC={daily:"Daily studio shows",studio:"Other studio shows",game:"Games"},
dur=m=>m<60?`${Math.round(m)} min`:`${Math.floor(m/60)} hr${Math.round(m%60)?` ${Math.round(m%60)} min`:""}`,
AX=["8 a.m.","11 a.m.","2 p.m.","5 p.m.","8 p.m.","11 p.m.","2 a.m."];
el.innerHTML=R.days.map((d,i)=>`<div class="rd">${d}</div><div class="rl">${R.progs.filter(p=>p[0]==i).map(p=>`<i class="rc-${p[3]}" style="left:${p[1]/10.8}%;width:${p[2]/10.8}%" data-tip="${esc(p[4])} · ${d}, ${p[5]} · ${dur(p[2])}"></i>`).join("")}</div>`).join("")+`<div></div><div class="rax">${AX.map((t,k)=>`<span style="left:${k/6*100}%">${t}</span>`).join("")}</div>`;
$("reclegend").innerHTML=["daily","studio","game"].map(c=>`<span><i class="rc-${c}"></i>${RC[c]}: ${Math.round(R.hours[c])} hours</span>`).join("");}}
$("dkstack").innerHTML=DKO.map(k=>`<i style="flex:${D.dk.by_exposure[k]};background:var(--${k})" data-tip="${DKN[k]}: ${fmt(D.dk.by_exposure[k])} DraftKings moments"></i>`).join("");
$("dkstacklab").innerHTML=DKO.map(k=>`<div><b>${Math.round(100*D.dk.by_exposure[k]/dkt)}%</b><i style="background:var(--${k})"></i>${DKN[k]}<br><span style="color:var(--soft)">${fmt(D.dk.by_exposure[k])} moments</span></div>`).join("");
const dmx=Math.max(...D.dk.by_show.map(r=>r.per_hour));
$("dkshows").innerHTML=D.dk.by_show.map(r=>`<div>${esc(r.show)}<small>${r.hours} hours</small></div><div class="bv"><span class="sg" style="width:calc(${r.per_hour/dmx}*(100% - 52px))" data-tip="${esc(r.show)}: ${fmt(r.events)} DraftKings moments in ${r.hours} hours">${KEYS.filter(k=>r.by[k]).map(k=>`<i style="flex:${r.by[k]};background:var(--${k})"></i>`).join("")}</span><b>${Math.round(r.per_hour)}</b></div>`).join("");
const lines=[["NFL","Panthers vs Buccaneers","TB −3","O/U 43.5"],["NBA","Jazz vs Trail Blazers","POR −10.5","O/U 225.5"],["NHL","Predators vs Blues","NSH +136 · STL −162","O/U 6.5"],["CFB","Texas vs Texas A&amp;M","TEX −10.5","O/U 41.5"],["NFL","Texans vs Steelers","HOU −2.5","O/U 36.5"],["NHL","Wild vs Kings","MIN −148 · LA +124","O/U 5.5"],["WCBB","TCU vs Memphis","TCU −17.5","O/U 137.5"]];
const one=lines.map(l=>`<span><s>${l[0]}</s>${l[1]} <u>${l[2]}</u> <u>${l[3]}</u></span>`).join("");
$("crawl").innerHTML=one+one;
const tot=D.exposure.reduce((a,e)=>a+e.events,0);
$("stack").innerHTML=D.exposure.map(e=>`<i style="flex:${e.events};background:var(--${e.kind})" data-tip="${NAMES[e.kind]}: ${fmt(e.events)} moments (${e.share_events}%)"></i>`).join("");
$("stacklab").innerHTML=D.exposure.map(e=>`<div><b>${e.share_events}%</b><i style="background:var(--${e.kind})"></i>${NAMES[e.kind]}<br><span style="color:var(--soft)">${fmt(e.events)} moments</span></div>`).join("");
const GN={"studio NBA":"NBA studio shows","studio NFL":"NFL studio shows","studio college basketball":"College basketball studio","studio college football":"College football studio","studio daily shows":"Daily shows","game college basketball":"College basketball games","studio other":"Other studio shows","game college football":"College football games","game NBA":"NBA games","game NFL":"NFL games"};
const mx1=Math.max(...D.groups.map(g=>g.per_hour)),mx2=Math.max(...D.groups.map(g=>g.airtime_pct));
const drawPairs=GS=>$("pairs").innerHTML=`<div class="h h0"></div><div class="h">Moments per hour</div><div class="h">Share of airtime with gambling</div>`+GS.map(g=>{const k=g.kind+" "+g.sport,hl=(k=="studio NFL"||k=="game NFL")?" hl":"";return `<div class="l${hl?" hlx":""}" style="${hl?"font-weight:700":""}">${GN[k]}<small>${g.hours} hours</small></div><div class="c${hl}"><i style="width:calc(${g.per_hour/mx1}*(100% - 56px));${hl?"background:var(--hi)":""}" data-tip="${GN[k]}: ${fmt(g.events)} moments in ${g.hours} hours"></i><b>${Math.round(g.per_hour)}</b></div><div class="c${hl}"><i style="width:calc(${g.airtime_pct/mx2}*(100% - 56px));${hl?"background:var(--hi)":""}" data-tip="${GN[k]}: ${g.airtime_pct}% of airtime"></i><b>${g.airtime_pct}%</b></div>`}).join("");
const order=[8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,0,1];
const mh=Math.max(...D.hours.map(h=>h.per_hour));
const lab=h=>h==0?"12a":h==12?"12p":h<12?h+"a":(h-12)+"p";
const hr=h=>h==0?"midnight":h==12?"noon":h<12?h+" a.m.":(h-12)+" p.m.";
const drawCols=(HS,nt)=>{const H=Object.fromEntries(HS.map(h=>[h.hour,h])),top=Math.max(...HS.map(h=>h.per_hour)),pk=order.find(h=>H[h].per_hour==top);
$("cols").innerHTML=order.map(h=>{const r=H[h];return `<i class="${h==pk?"pk":""}" style="height:${100*r.per_hour/mh}%" data-tip="${hr(h)} hour: ${Math.round(r.per_hour)} moments an hour (${fmt(r.events)} over ${r.recorded_hours} hours tracked)"></i>`}).join("")+(nt?`<span class="ann" style="right:0;top:${100-100*top/mh-16}%">Without the ticker, the highest hour is ${hr(pk)}: ${Math.round(top)} an hour</span>`:`<span class="ann" style="left:36%;top:-4px">Afternoon studio shows: ${Math.round(mh)} an hour at 3 p.m.</span><span class="ann" style="left:70%;top:${100-100*H[21].per_hour/mh-18}%">Prime-time games: about 21</span>`)};
$("colax").innerHTML=order.map(h=>`<span>${[8,12,16,20,0].includes(h)?lab(h):""}</span>`).join("");
const codes=[["TIPOFF",8,"Basketball games"],["GETUP",7,"Get Up"],["FIRSTTAKE",7,"First Take"],["SUNDAY",3,"Sunday NFL Countdown"],["NFLLIVE",2,"NFL Live"],["BIGDAY",2,"Big Day"],["GAMEDAY",2,"College GameDay"],["MONDAY",1,"Monday Night Countdown"]];
$("codes").innerHTML=codes.map(c=>`<span>${c[0]}<small>${c[2]} · ${c[1]}</small></span>`).join("");
const TKN={DraftKings:398,FanDuel:1},PE={BetMGM:1078,"MGM Resorts":814,DraftKings:7,Kalshi:2,Underdog:1,Robinhood:1};
const drawOps=nt=>{const named=D.operators.filter(o=>!["(unnamed)","lottery","casino"].includes(o.operator)).map(o=>({operator:o.operator,events:o.events-(nt?TKN[o.operator]||0:0)})).sort((a,b)=>b.events-a.events).slice(0,10);const mo=D.operators.filter(o=>o.operator=="DraftKings")[0].events;
$("ops").innerHTML=named.map(o=>{const pe=PE[o.operator]||0,rest=o.events-pe;return `<div>${esc(o.operator)}</div><div class="bv"><span class="sg" style="width:calc(${o.events/mo}*(100% - 52px))" data-tip="${esc(o.operator)}: ${fmt(o.events)} named moments, ${fmt(pe)} of them in Players Era broadcasts">${pe?`<i class="pe" style="flex:${pe}"></i>`:""}${rest?`<i style="flex:${rest}"></i>`:""}</span><b>${fmt(o.events)}</b></div>`}).join("")};
const setT=on=>{document.body.classList.toggle("nt",!on);document.querySelectorAll(".tgl button").forEach(b=>b.setAttribute("aria-checked",on));drawPairs(on?D.groups:D.nt.groups);drawCols(on?D.hours:D.nt.hours,!on);drawOps(!on)};
document.querySelectorAll(".tgl button").forEach(b=>b.addEventListener("click",()=>{const y=b.getBoundingClientRect().top;setT(b.getAttribute("aria-checked")!="true");scrollBy(0,b.getBoundingClientRect().top-y)}));
setT(true);
const ad=D.ads.filter(a=>a[0]!="ESPN");const ma=ad[0][1];
$("ads").innerHTML=ad.map(a=>`<div>${esc(a[0])}</div><div class="bv"><i style="width:calc(${a[1]/ma}*(100% - 40px))"></i><b>${a[1]}</b></div>`).join("")+`<div style="color:var(--soft)">Other</div><div class="bv"><i style="width:calc(${1/ma}*(100% - 40px))"></i><b>1</b></div>`;
const G=[
 ["graphic","Studio graphics",[["graphic1","The NBA MVP race told in betting odds, with “odds by DraftKings (subject to change).”","<i>SportsCenter</i>, Dec. 3"],["graphic2","An analyst's pick, “Seahawks ML (−123),” under an “Odds by DraftKings” banner.","<i>SportsCenter</i>, Nov. 29"],["graphic3","A DraftKings board of each team's odds to make the College Football Playoff.","<i>The Pat McAfee Show</i>, Nov. 30"]]],
 ["sign","Set pieces",[["set1","Two DraftKings props on one desk: a cap perched on a Patriots helmet, and a black helmet carrying the DraftKings crown.","<i>The Pat McAfee Show</i>, Dec. 3"],["set3","The DraftKings cap stays in the host's corner window while a highlight plays.","<i>The Pat McAfee Show</i>, Nov. 23"],["set2","A DraftKings Sports panel on the front of the desk, visible in wide shots of the studio.","<i>The Pat McAfee Show</i>, Dec. 4"]]],
 ["talk","Spoken mentions",[["talk1","“DraftKings is now live in all 50 states … Use the promo code GETUP when you sign up.”","<i>Get Up</i>, Nov. 25"],["talk2","“Look at tonight's touchdown targets presented by DraftKings. These are the players most bet on by America …”","<i>Monday Night Countdown</i>, Nov. 30"],["talk3","“Hello, beautiful people, and welcome back to our humble abode, the DraftKings Thunderdome.”","<i>The Pat McAfee Show</i>, Dec. 1"]]],
 ["commercial","Commercials",[["ad1","DraftKings: “Spend $5, get $200 in bonuses.”","During <i>Inside the NBA</i>, Nov. 26"],["ad2","PrizePicks, a pick'em fantasy app: “Get $50 instantly.”","During <i>Get Up</i>, Nov. 23"],["ad3","Kalshi, a prediction market, pitching a joke gadget.","During <i>SportsCenter</i>, Dec. 6"]]],
 ["ticker","Ticker",[["ticker1","Knicks vs. Bucks: NY −7.5, O/U 222.5, scrolling past beside the scores.","<i>NFL Live</i>, Dec. 2"],["ticker2","Packers vs. Rams: LAR −2.5, O/U 44.5, under an aerial shot of the stadium.","<i>NFL Live</i>, Nov. 23"],["ticker3","“Favorites to win Heisman Trophy (DraftKings),” with Ohio State's Jeremiah Smith at −380.","<i>College GameDay</i>, Nov. 28"]]],
 ["sign","Signs",[["sign1","A BetMGM logo painted on the court in Las Vegas, with MGM Resorts at center court.","Players Era: Maryland vs. San Diego State, Nov. 26"],["sign3","FanDuel logos on the backdrop behind Jayden Daniels at a Commanders press conference.","<i>SportsCenter</i>, Nov. 29"],["sign4","Caesars Rewards boards along the court at a Cavaliers home game.","<i>NBA Today</i>, Dec. 2"],["sign2","BetMGM and BetRivers boards at a Pistons home game, inside a highlight.","<i>SportsCenter</i>, Dec. 1"]]]];
const P=[
 ["talk","Joe Fortenbaugh, betting analyst",[["pick1","“Let's find out what the smart money says. Our betting expert is Joe Fortenbaugh.” He takes the Bears and lays the three.","<i>Get Up</i>, Dec. 4"]]],
 ["talk","Erin Dolan, betting expert",[["pick2","The “Dog of the Week,” brought to you by DraftKings: “We will all be cheered up if we can find ourselves an underdog to bet on today.” She takes the Ravens and the six and a half points.","<i>Sunday NFL Countdown</i>, Nov. 29"]]],
 ["talk","Tyler Fulghum, betting analyst",[["pick3","Picks pulled from beer coolers, odds presented by DraftKings: “I like a few Longhorn Tallboys plus the points against Georgia.”","<i>SportsCenter</i>, Dec. 4"]]],
 ["talk","The McAfee desk",[["pick4","“I can find a seven for you on DraftKings if you want.” … “We're trading down here in Georgia.” “You guys gambling up there responsibly. DraftKings available everywhere.”","<i>The Pat McAfee Show</i>, Dec. 4"]]]];
/* second each clip starts in the supercuts, for the progress dots */
const CUES={daycut:[0,4.9,6.87,10.17,11.57,15.23,18.37,25.87,31.93,34.33,37.4],mcafeecut:[0,4.7,6.93,9.23,11.2,14.47,17.87,20.43,22.1,23.53,27.23,31.5],promocut:[0,4.83,9.17,13.5,17.9,22.63,28.33,32.97],logocut:[0,2.77,5.67,7.97,10.87,13.87,16.63,19.4,22.17,24.87,26.63,29.23,31.4,33.7,36.47]};
const cards=(id,G,snd)=>{const el=document.getElementById(id);if(!el)return;
el.innerHTML=G.map(([k,name,cl],gi)=>`<div class="card" data-g="${gi}"><div class="vid"><video muted playsinline preload="none" src="${MB}${cl[0][0]}.mp4" poster="${MB}${cl[0][0]}.jpg"></video>${k=="talk"||snd?`<button class="snd" type="button">Sound on</button>`:""}</div>${CUES[cl[0][0]]?`<div class="cues">${CUES[cl[0][0]].map((c,i,a)=>`<button type="button" aria-label="Clip ${i+1} of ${a.length}"></button>`).join("")}</div>`:""}<div class="k"><i style="background:var(--${k})"></i>${name}</div><div class="cap"><p>${cl[0][1]}</p><small>${cl[0][2]}</small></div><div class="dots">${cl.length<2?"":cl.map((c,i)=>`<button type="button" aria-label="Example ${i+1} of ${cl.length}" aria-current="${i==0}"></button>`).join("")}</div></div>`).join("");
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
el.querySelectorAll(".card").forEach(card=>{
 const cl=G[card.dataset.g][2],v=card.querySelector("video"),cap=card.querySelector(".cap"),ds=[...card.querySelectorAll(".dots button")],sb=card.querySelector(".snd");
 let i=0,seen=false;
 const show=(n,play)=>{i=(n+cl.length)%cl.length;const c=cl[i];v.src=`${MB}${c[0]}.mp4`;v.poster=`${MB}${c[0]}.jpg`;cap.innerHTML=`<p>${c[1]}</p><small>${c[2]}</small>`;ds.forEach((d,j)=>d.setAttribute("aria-current",j==i));if(play)v.play().catch(()=>{})};
 v.addEventListener("ended",()=>show(i+1,seen&&!still||!v.muted));
 ds.forEach((d,j)=>d.addEventListener("click",()=>show(j,true)));
 const q=CUES[cl[0][0]],qs=[...card.querySelectorAll(".cues button")];
 if(q){const mark=()=>{let n=0;while(n<q.length-1&&v.currentTime>=q[n+1]-.02)n++;qs.forEach((b,j)=>{if(j==n){b.setAttribute("aria-current","true");if(!v.paused)b.classList.add("seen")}else b.removeAttribute("aria-current")})};
  ["timeupdate","seeked","playing"].forEach(e=>v.addEventListener(e,mark));
  qs.forEach((b,j)=>b.addEventListener("click",()=>{const go=()=>{v.currentTime=q[j]+.03;v.play().catch(()=>{})};if(v.readyState)go();else{v.addEventListener("loadedmetadata",go,{once:true});v.preload="auto";v.load()}}))}
 v.addEventListener("click",()=>v.paused?v.play().catch(()=>{}):v.pause());
 if(sb)sb.addEventListener("click",()=>{v.muted=!v.muted;sb.textContent=v.muted?"Sound on":"Sound off";if(!v.muted){v.currentTime=0;v.play().catch(()=>{})}});
 new IntersectionObserver(es=>es.forEach(e=>{seen=e.isIntersecting;if(seen&&!still){v.preload="auto";v.play().catch(()=>{})}else if(!seen&&v.muted)v.pause()}),{threshold:.35}).observe(v);
});
};
const TD=[["graphic","“Touchdown targets,” presented by DraftKings",[["mnc1","“Look at tonight's touchdown targets presented by DraftKings. These are the players most bet on by America to score an anytime touchdown.” Beside the odds: “New sportsbook customers bet $5, get $150 in bonus bets. Use code: MONDAY.”","<i>Monday Night Countdown</i>, Nov. 30"]]]];
/* the ad walls have a 3-column version for narrow screens */
const WM=matchMedia("(max-width:760px)").matches?"_m":"";
const SOLO=[
 ["daycut","talk","One Monday on ESPN",1,["daycut","Monday, Nov. 30, from <i>Get Up</i> in the morning to <i>Monday Night Countdown</i> at night. Every line and logo aired during the shows themselves. DraftKings turned up 152 times across 11 shows, the second most of any day I tracked.","ESPN, Nov. 30"]],
 ["logocut","sign","Gambling signs in the games",0,["logocut","Each shot pauses on the sign. Sportsbooks, casinos and a state lottery pay to be seen inside the games. These shots show FanDuel, bet365, BetMGM, Caesars, DraftKings, BetRivers, Hard Rock Bet, Parx, Treasure Island and the Michigan Lottery in NFL, NBA, NHL and college games on ESPN.","Games, highlights and press conferences on ESPN, Nov. 23 to Dec. 6"]],
 ["promocut","talk","“Use promo code …”",1,["promocut","The same script on seven shows and a Heat game: “Download the DraftKings app and use promo code …” The codes are GETUP, FIRSTTAKE, BIGDAY, NFLLIVE, MONDAY, TIPOFF, SUNDAY and GAMEDAY. Each one aired with ESPN's ticker still running.","<i>Get Up</i>, <i>First Take</i>, <i>Big Day</i>, <i>NFL Live</i>, <i>Monday Night Countdown</i>, Heat at 76ers, <i>Sunday NFL Countdown</i>, <i>College GameDay</i>"]],
 ["mcafeecut","talk","“Welcome to the DraftKings Thunderdome”",1,["mcafeecut","Two weeks of <i>The Pat McAfee Show</i> in 35 seconds. “Welcome back to our humble abode, the DraftKings Thunderdome.” … “The best sportsbook on earth, DraftKings.” … “I can find a seven for you on DraftKings if you want.”","<i>The Pat McAfee Show</i>, Nov. 23 to Dec. 4"]],
 ["adwall","commercial","DraftKings commercials, all at once",0,["dkwall"+WM,"Thirty of the times a DraftKings commercial ran on ESPN in the two weeks, in order.","Nov. 23 to Dec. 6, times are Eastern"]],
 ["otherwall","commercial","Everyone else's commercials, all at once",0,["otherwall"+WM,"Thirty more spots in the same two weeks, from PrizePicks, Kalshi, FanDuel, BetMGM, Robinhood, Underdog and MGM Rewards.","Nov. 23 to Dec. 6, times are Eastern"]]];
cards("gal",G);cards("picks",P);cards("tdclip",TD,1);
SOLO.forEach(([id,k,name,snd,c])=>cards(id,[[k,name,[c]]],snd));
{const el=document.getElementById("runs");if(el&&D.runs){$("runlegend").innerHTML=`<span style="font-weight:700">DraftKings:</span>`+lg+`<span><i style="background:var(--other)"></i>Other gambling, including ticker odds</span><span><i class="hatch"></i>Gaps between programming blocks</span>`;const pc=(t,S)=>(100*t/S).toFixed(3)+"%";el.innerHTML=D.runs.map(g=>{const S=g.span,tk=[];for(let m=0;m<=S/60;m+=15)tk.push(m);return `<h4>${esc(g.show)}</h4>`+g.rows.map(r=>`<div class="run"><div class="rw">${esc(r.when)}</div><div class="lane">${r.rec.map(([a,b])=>`<b style="left:${pc(a,S)};width:${pc(b-a,S)}"></b>`).join("")}${r.rec.slice(1).map(([a],j)=>`<u style="left:${pc(r.rec[j][1],S)};width:${pc(a-r.rec[j][1],S)}"></u>`).join("")}${r.events.filter(e=>!e[3]).concat(r.events.filter(e=>e[3])).map(([a,b,x,k])=>`<i style="left:${pc(a,S)};width:${pc(Math.max(b-a,1),S)};background:var(--${k?x:"other"})"></i>`).join("")}</div><div class="rn"><strong>${r.dk}</strong> of ${r.all}</div></div>`).join("")+`<div class="run rax"><div></div><div class="axis">${tk.map((m,i)=>`<span class="${m%30?"q":""}" style="left:${pc(m*60,S)}">${m}${i==tk.length-1?" min":""}</span>`).join("")}</div><div></div></div>`}).join("")}}

const tip=document.getElementById("tip");
document.addEventListener("pointerover",e=>{const t=e.target.closest("[data-tip]");if(!t){tip.style.opacity=0;return}tip.textContent=t.dataset.tip;tip.style.opacity=1});
document.addEventListener("pointermove",e=>{const w=tip.offsetWidth,x=Math.min(e.clientX+14,innerWidth-w-8);tip.style.left=x+"px";tip.style.top=(e.clientY+18)+"px"});
document.addEventListener("pointerout",e=>{if(!e.relatedTarget||!e.relatedTarget.closest?.("[data-tip]"))tip.style.opacity=0});
}
