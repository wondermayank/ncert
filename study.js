// Voice, photo doubts, flashcards, mock test, cheatsheet PDF
(() => {
const el=(tag,text="",cls="")=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e};
const btn=(label,fn,cls="")=>{const b=el("button",label,cls);b.type="button";b.onclick=fn;return b};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
document.head.append(el("style",`
.row button{flex:none;white-space:nowrap}.row{display:flex;gap:10px;flex-wrap:wrap;margin:10px 0}
.dock{display:flex;gap:12px;overflow-x:auto;flex:none;height:210px;padding:70px 16px 0;margin:-70px 0 -82px;position:relative;z-index:1;pointer-events:none;scrollbar-width:none;transition:margin-top .5s cubic-bezier(.3,1.4,.5,1)}.dock::-webkit-scrollbar{display:none}.dock.up{margin-top:-4px}
.dock button.pc{pointer-events:auto;flex:none;width:100px;height:140px;padding:10px 8px;display:flex;flex-direction:column;align-items:center;text-align:center;white-space:normal;border-radius:22px;background:#fff;border:2px solid #cfe1ff;transform-origin:50% 100%;transition:transform .5s cubic-bezier(.3,1.7,.5,1),background .25s,color .25s}
.dock button.pc:nth-child(odd){transform:rotate(-2deg)}.dock button.pc:nth-child(even){transform:rotate(2deg)}.dock button.pc:hover{transform:translateY(-8px) rotate(0)}
.pc .ci{font-size:30px;line-height:1.15;margin-top:2px}.pc b{font:700 13px/1.3 Nunito,sans-serif}.pc small{margin-top:auto;margin-bottom:6px;font-size:11px;line-height:1.3;color:#4668a5}
.pc .s2{display:none}.dock button.pc.on{transform:translateY(-66px) rotate(0) scale(1.06);background:var(--blue);color:#fff;border-color:#fff;box-shadow:var(--bclay);animation:pop .55s}.pc.on small{color:#e6f0ff}.pc.on .s1{display:none}.pc.on .s2{display:block}
@keyframes pop{40%{scale:1.14}70%{scale:.97}}
.install{margin-left:auto;flex:none;padding:9px 13px}header>div:nth-child(2){min-width:0}header p{overflow-wrap:anywhere}
@media(prefers-reduced-motion:reduce){.dock,.dock button.pc{transition:none}}
#form{position:relative;z-index:2}.menu{display:flex;flex-direction:column;gap:8px;flex:none;max-height:40%;overflow:auto;padding:8px;position:relative;z-index:3}.menu[hidden]{display:none}
#panel{position:fixed;inset:0;z-index:5;background:var(--sky);overflow:auto;padding:calc(14px + env(safe-area-inset-top)) 16px calc(24px + env(safe-area-inset-bottom))}#panel[hidden]{display:none}
.wrap{max-width:680px;margin:auto}.block{background:#fff;box-shadow:var(--clay);border-radius:26px;padding:16px;margin:16px 0;white-space:pre-wrap;overflow-wrap:anywhere}
.flip{perspective:1000px;display:block;width:100%;height:340px;background:none;box-shadow:none;padding:0}
.card{position:relative;display:block;height:100%;transition:transform .6s;transform-style:preserve-3d}.flip.on .card{transform:rotateY(180deg)}
.face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;overflow:auto;border-radius:34px;padding:24px;background:#fff;box-shadow:var(--clay);font-size:18px}.back{transform:rotateY(180deg);background:var(--blue);color:#fff;box-shadow:var(--bclay)}
.opt{display:block;margin:12px 0;font-weight:500}.right{color:#126b34}.wrong{color:#a3182b}
@media print{html,body{height:auto;background:#fff}main,.noprint{display:none!important}#panel{position:static;overflow:visible;background:#fff;padding:0}.block{box-shadow:none;border:1px solid #9bc;break-inside:avoid}}`));
const panel=el("div");panel.id="panel";panel.hidden=true;document.body.append(panel);
function open(title){
  const w=el("div","","wrap"),bar=el("div","","row noprint");
  bar.append(btn("Close",()=>{panel.hidden=true;speechSynthesis?.cancel()}));
  w.append(bar,el("h1",title));panel.replaceChildren(w);panel.hidden=false;panel.scrollTop=0;return {w,bar};
}
// rows that match a chapter or topic name
async function pick(name){
  const d=await load($("subject").value),T=x=>[...new Set(words(x).filter(w=>!STOP.has(w)))],terms=T(name),hint=T(hints[name]||"");
  const sc=(ts,t,i)=>ts.reduce((n,w)=>n+(t.has(w)?2:d.tok[i].has(w)?1:0),0);
  return {d,rows:d.q.map((r,i)=>{const t=new Set(words(r[0]));return{r,s:Math.max(sc(terms,t,i)/(terms.length||1),sc(hint,t,i)/2)}})
    .filter(x=>x.s>=.7).sort((a,b)=>b.s-a.s).map(x=>x.r)};
}
async function study(kind,name){
  try{
    const {d,rows}=await pick(name);
    if(!rows.length){add("No saved notes for this name. Try the main topic word.");return}
    if(kind==="cards") cards(name,shuffle(rows.slice(0,60)).slice(0,10));
    else if(kind==="mock") mock(name,rows);
    else if(kind==="imp") important(name,rows.slice(0,15));
    else sheet(name,d,rows.slice(0,40));
  }catch{add("The notes did not load. Check your internet and try again.")}
}
function cards(name,list){
  const {w}=open("Flashcards: "+name),box=el("div"),nav=el("div","","row");let n=0;
  const show=()=>{const f=btn("",()=>f.classList.toggle("on"),"flip"),c=el("span","","card");c.append(el("span",list[n][1],"face"),el("span",list[n][2],"face back"));f.append(c);box.replaceChildren(el("p",`Card ${n+1} of ${list.length}. Tap to flip.`),f)};
  nav.append(btn("Previous",()=>{n=(n-1+list.length)%list.length;show()}),btn("Next",()=>{n=(n+1)%list.length;show()}));w.append(box,nav);show();
}
function mock(name,rows){
  const seen=new Set(),pool=shuffle(rows.slice(0,150).filter(r=>r[2].length<=180&&!seen.has(r[2])&&seen.add(r[2])));
  if(pool.length<4){add("Not enough short answers to make a mock test for this name.");return}
  const {w}=open("Mock test: "+name),form=el("form");form.style.cssText="display:block;background:none;box-shadow:none;padding:0";
  const test=pool.slice(0,10).map((r,i)=>{const others=shuffle(pool.filter(x=>x!==r)).slice(0,3).map(x=>x[2]),box=el("div",`${i+1}. ${r[1]}`,"block");
    shuffle([r[2],...others]).forEach(o=>{const l=el("label","","opt"),c=el("input");c.type="radio";c.name="m"+i;c.value=o;c.style.cssText="flex:none;margin-right:8px";l.append(c,o);box.append(l)});form.append(box);return{r,box,i}});
  const done=el("button","Submit test"),result=el("h2");result.setAttribute("aria-live","polite");
  form.onsubmit=e=>{e.preventDefault();let score=0;test.forEach(({r,box,i})=>{const v=form.querySelector(`input[name="m${i}"]:checked`)?.value,ok=v===r[2];score+=ok;box.append(el("p",(ok?"Correct. ":v?"Wrong. ":"Skipped. ")+"Answer: "+r[2],ok?"right":"wrong"))});
    form.querySelectorAll("input").forEach(x=>x.disabled=true);done.remove();result.textContent=`Score: ${score} out of ${test.length}`;result.scrollIntoView();
    const row=el("div","","row noprint");row.append(btn("Save as PDF",()=>print()),btn("New test",()=>mock(name,rows)));form.append(row)};
  form.append(done,result);w.append(form);
}
function important(name,rows){
  const {w,bar}=open("Important questions: "+name);bar.append(btn("Save as PDF",()=>{w.querySelectorAll("details").forEach(x=>x.open=true);print()}));
  rows.forEach((r,i)=>{const b=el("div",`${i+1}. ${r[1]}`,"block"),x=el("details");x.append(el("summary","Show answer"),r[2]);b.append(x);w.append(b)});
}
function sheet(name,d,rows){
  const {w,bar}=open("Cheatsheet: "+name);bar.append(btn("Save as PDF",()=>print()));
  const groups=new Map();rows.forEach(r=>{if(!groups.has(r[0]))groups.set(r[0],[]);groups.get(r[0]).push(r)});
  [...groups].slice(0,12).forEach(([topic,list])=>{const b=el("div","","block");const note=d.e[list[0][3]];b.append(el("h2",topic),el("p",note));list.slice(0,note?4:20).forEach(r=>b.append(el("strong",r[1]),el("p",r[2])));w.append(b)});
  w.append(el("p","Made from dataset notes. Check with your textbook."));
}
// buttons under each answer
window.answerTools=out=>{
  const text=out.innerText,question=[...document.querySelectorAll(".me")].pop()?.textContent||"Answer",row=el("div","","row");
  row.append(btn("Read aloud",()=>{if(!window.speechSynthesis)return add("Read aloud is not supported in this browser.");if(speechSynthesis.speaking)return speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text.replace("Notes used",""));u.lang="en-IN";speechSynthesis.speak(u)}),
    btn("Save as PDF",()=>{const {w,bar}=open(question);bar.append(btn("Save as PDF",()=>print()));w.append(el("div",text,"block"));print()}));
  out.append(row);
};
function mic(){
  const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R)return add("Voice questions are not supported in this browser. Try Chrome.");
  const r=new R();r.lang="en-IN";r.onresult=e=>ask(e.results[0][0].transcript);r.onerror=()=>add("I could not hear you. Allow the microphone and try again.");
  try{r.start();$("q").placeholder="Listening…";r.onend=()=>$("q").placeholder="Ask your question"}catch{}
}
const file=el("input");file.type="file";file.accept="image/*";
file.onchange=async()=>{
  const f=file.files[0];file.value="";if(!f||busy)return;busy=true;$("send").disabled=true;
  const question=$("q").value.trim()||"Solve this doubt step by step.";add("Photo: "+question,true);const out=add("Reading your photo…");
  try{
    const img=await createImageBitmap(f),k=Math.min(1,1280/Math.max(img.width,img.height)),c=document.createElement("canvas");c.width=img.width*k;c.height=img.height*k;c.getContext("2d").drawImage(img,0,0,c.width,c.height);
    const r=await fetch("/api/ask",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question,image:c.toDataURL("image/jpeg",.8),mode:$("mode").value})});
    if(r.status===501)out.textContent="Photo doubts need the GROQ_API_KEY secret in Cloudflare.";else{if(!r.ok)throw 0;out.textContent=(await r.json()).answer;answerTools(out);$("q").value=""}
  }catch{out.textContent="The photo could not be solved. Try a clearer photo."}
  busy=false;$("send").disabled=false;
};
// floating cards tucked into the chat bar, plus @ commands
const TOOLS=[["flashcards","🃏","Flashcards"],["mock","📝","Mock test"],["cheatsheet","📄","Cheatsheet"],["imp","⭐","Imp Qs"],["voice","🎤","Voice"],["photo","📸","Photo"]];
const KIND={flashcards:"cards",mock:"mock",cheatsheet:"sheet",imp:"imp"};
const DESC={flashcards:"Flip and learn",mock:"10 questions",cheatsheet:"Chapter notes",imp:"Top questions",voice:"Ask by voice",photo:"Snap a doubt"};
let selected="";
const dock=el("div","","dock"),menu=el("div","","menu");menu.hidden=true;
function select(key){
  selected=key;dock.classList.toggle("up",!!key);
  dock.querySelectorAll("button").forEach(b=>{const on=b.dataset.key===key;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});
  const t=TOOLS.find(x=>x[0]===key);
  $("q").placeholder=t?`Chapter name for ${t[2]}`:"Ask, or type @";$("send").textContent=t?"Make":"Ask";
}
function use(key){
  menu.hidden=true;
  if(key==="voice")return mic();
  if(key==="photo")return file.click();
  select(selected===key?"":key);
}
TOOLS.forEach(([key,icon,label])=>{const b=btn("",()=>use(key),"pc");b.dataset.key=key;b.append(el("span",icon,"ci"),el("b",label),el("small",DESC[key],"s1"),el("small","Selected ✓","s2"));dock.append(b)});
const baseAsk=window.ask;
window.ask=raw=>{
  let text=raw.trim();const m=text.match(/^@(\w*)\s*([\s\S]*)$/);
  if(m){
    const w=m[1].toLowerCase(),t=w&&TOOLS.find(x=>x[0].startsWith(w)||x[2].toLowerCase().replace(" ","").startsWith(w)||(w.startsWith("card")&&x[0]==="flashcards"));
    if(!t){add("Try @flashcards, @mock, @cheatsheet, @imp, @voice or @photo.");return}
    text=m[2].trim();menu.hidden=true;$("q").value=text;
    if(!KIND[t[0]]){$("q").value="";return use(t[0])}
    select(t[0]);if(!text)return;
  }
  if(!selected)return baseAsk(text);
  const name=text||$("chapter").value;
  if(!name){add("Type a chapter name in the box, or pick a chapter.");return}
  add(`@${selected} ${name}`,true);$("q").value="";study(KIND[selected],name);
};
$("q").addEventListener("input",()=>{
  const m=$("q").value.match(/^@(\w*)$/);menu.hidden=!m;if(!m)return;
  const list=TOOLS.filter(t=>t[0].startsWith(m[1].toLowerCase()));menu.hidden=!list.length;
  menu.replaceChildren(...list.map(([key,icon,label])=>btn(`${icon} @${key}  ${label}`,()=>{$("q").value="";if(KIND[key]){select(key);menu.hidden=true;$("q").focus()}else use(key)})));
});
$("form").before(menu,dock);select("");
// install as an app
let deferred=null;
const inst=btn("📲 Install",async()=>{
  if(deferred){deferred.prompt();await deferred.userChoice;deferred=null;inst.hidden=true;return}
  add("To install: tap the Share button in Safari, then Add to Home Screen.");
},"install");
inst.hidden=true;$("head").append(inst);
const standalone=matchMedia("(display-mode: standalone)").matches||navigator.standalone;
if(!standalone&&/iphone|ipad|ipod/i.test(navigator.userAgent))inst.hidden=false;
addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferred=e;if(!standalone)inst.hidden=false});
addEventListener("appinstalled",()=>{inst.hidden=true});
if("serviceWorker" in navigator)addEventListener("load",()=>navigator.serviceWorker.register("/sw.js").catch(()=>{}));
})();
