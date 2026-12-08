"use strict";
const byId = id => document.getElementById(id);
function cellTable(headers, rows) {
  const table = document.createElement("table");
  const head = table.createTHead().insertRow();
  headers.forEach(name => { const cell = document.createElement("th"); cell.textContent=name; head.append(cell); });
  const body=table.createTBody();
  rows.forEach(row => { const tr=body.insertRow(); row.forEach(value=>tr.insertCell().textContent=value); });
  return table;
}
function runLab(form) {
  const data=new FormData(form), out=form.parentElement.querySelector(".result");
  const value=(k)=>String(data.get(k)).trim();
  out.replaceChildren();
  const say=s=>{const p=document.createElement("p");p.textContent=s;out.append(p);};
  if(form.id==="binary"){
    const a=value("a"), b=value("b");
    if(!/^[01]{4}$/.test(a)||!/^[01]{4}$/.test(b))return say("请输入两个四位二进制数，例如 0111 和 0001。");
    const av=parseInt(a,2),bv=parseInt(b,2),sig=n=>n<8?n:n-16, sum=av+bv;
    const rows=[];let carry=0;
    for(let i=0;i<4;i++){const x=av>>i&1,y=bv>>i&1,next=x+y+carry;rows.push([i,x,y,carry,next%2,next>>1]);carry=next>>1;}
    out.append(cellTable(["位（从低到高）","A","B","输入进位","和位","输出进位"],rows));
    const overflow=sig(av)+sig(bv)!==sig(sum%16);
    say("结果 "+(sum%16).toString(2).padStart(4,"0")+"。无符号真值和 "+sum+"，末端进位 "+carry+"。补码真值和 "+(sig(av)+sig(bv))+"，"+(overflow?"发生":"没有")+"有符号溢出。");
  } else if(form.id==="cache") {
    const tokens=value("seq").split(/[\s,，、]+/);
    if(tokens.length>48 || tokens.some(v=>!/^\d{1,6}$/.test(v)))return say("请输入 1～48 个十进制块号（0～999999），用逗号或空格隔开。");
    const ways=Number(value("ways")), sets=4/ways, groups=Array.from({length:sets},()=>[]), rows=[];let hits=0;
    tokens.map(Number).forEach((block,i)=>{
      const idx=block%sets, group=groups[idx], pos=group.indexOf(block);let evicted="—";
      if(pos>=0){hits++;if(value("policy")==="LRU"){group.splice(pos,1);group.push(block);}}
      else {if(group.length===ways)evicted=group.shift();group.push(block);}
      rows.push([i+1,block,idx,pos>=0?"命中":"缺失",evicted,group.join(" → ")]);
    });
    say("共 "+tokens.length+" 次访问，命中 "+hits+" 次，缺失 "+(tokens.length-hits)+" 次。");out.append(cellTable(["步","块号","组","结果","淘汰块","该组（旧 → 新）"],rows));
  } else {
    const seq=value("seq").toUpperCase().replace(/[\s,，、]/g,"");
    if(!/^[TN]{1,48}$/.test(seq))return say("请输入 1～48 个 T 或 N。T 表示跳转，N 表示不跳转。");
    let state=parseInt(value("initial"),2), hits=0; const rows=[],bits=n=>n.toString(2).padStart(2,"0");
    [...seq].forEach((actual,i)=>{const pred=state>=2?"T":"N",old=state;hits+=Number(pred===actual);state=Math.max(0,Math.min(3,state+(actual==="T"?1:-1)));rows.push([i+1,bits(old),pred,actual,pred===actual?"正确":"错误",bits(state)]);});
    say("命中 "+hits+" / "+seq.length+"，末态 "+bits(state)+"。");out.append(cellTable(["步","预测前","预测","实际","结果","预测后"],rows));
  }
}
document.querySelectorAll(".lab form").forEach(form=>{
  form.addEventListener("submit",e=>{e.preventDefault();runLab(form);});
  form.addEventListener("input",()=>runLab(form));runLab(form);
});
document.querySelectorAll("textarea[data-key]").forEach(area=>{
  const key="coa2.review.v1."+area.dataset.key;
  try{area.value=localStorage.getItem(key)||"";}catch{}
  area.addEventListener("input",()=>{try{localStorage.setItem(key,area.value);}catch{const status=area.parentElement.querySelector(".draft-status");status.textContent="当前浏览器无法保存草稿，请在关闭前复制。";status.hidden=false;}});
});
const explain=JSON.parse(byId("explanations").textContent);
document.querySelectorAll("[data-quiz]").forEach(group=>{
  const key="coa2.review.v1.choice."+group.dataset.quiz, buttons=[...group.querySelectorAll(".choices button")];
  const mark=(index)=>{
    buttons.forEach((b,i)=>{
      const selected=i===index;
      b.setAttribute("aria-pressed",String(selected));
      b.classList.toggle("correct",selected&&i===Number(group.dataset.correct));
      b.classList.toggle("wrong",selected&&i!==Number(group.dataset.correct));
    });
    const ok=index===Number(group.dataset.correct), msg=group.querySelector(".feedback");
    msg.textContent=(ok?"正确。":"再核对一下。")+explain[group.dataset.quiz];
    msg.classList.toggle("bad",!ok);
  };
  try{const v=localStorage.getItem(key);if(v!==null && buttons[Number(v)])mark(Number(v));}catch{}
  buttons.forEach((b,i)=>b.addEventListener("click",()=>{mark(i);try{localStorage.setItem(key,String(i));}catch{}}));
});
let printSections=[];
window.addEventListener("beforeprint",()=>{
  printSections=[...document.querySelectorAll(".source-section details:not([open])")];printSections.forEach(d=>d.open=true);
});
window.addEventListener("afterprint",()=>{printSections.forEach(d=>d.open=false);printSections=[];});

// 通过 URL 定位讲义、期末题与速查，书签和浏览器返回键仍可使用。
const mastMenu = document.querySelector(".contents");
const panels = [...document.querySelectorAll("[data-view]")];
const directories = [...document.querySelectorAll("[data-directory]")];
const routeLinks = [...document.querySelectorAll("[data-route]")];
const quickSearch = document.getElementById("topic-search");
const quickTopics = [...document.querySelectorAll(".quick-topic")];
const quickIndex = new Map([...document.querySelectorAll(".quick-index a")].map(a => [a.hash.slice(1), a.parentElement]));
const quickEmpty = document.getElementById("quick-empty");

function normalizeSearch(value) {
  return value.normalize("NFKC").toLowerCase().trim();
}
const topicText = new Map(quickTopics.map(topic => {
  const body = [...topic.children].filter(e => !e.classList.contains("topic-links")).map(e => e.textContent).join(" ");
  return [topic, normalizeSearch(topic.dataset.search + " " + body)];
}));
function filterTopics() {
  const terms = normalizeSearch(quickSearch.value).split(/\s+/).filter(Boolean);
  let matches = 0;
  for (const topic of quickTopics) {
    const shown = terms.every(term => topicText.get(topic).includes(term));
    topic.hidden = !shown;
    quickIndex.get(topic.id).hidden = !shown;
    if (shown) matches++;
  }
  quickEmpty.hidden = matches > 0;
}
quickSearch.addEventListener("input", filterTopics);

function fragment() {
  try { return decodeURIComponent(location.hash.slice(1)); } catch { return ""; }
}
function showLocation(shouldScroll) {
  const key = fragment();
  const target = document.getElementById(key);
  const panel = target?.closest("[data-view]") || panels[0];
  panels.forEach(el => { el.hidden = el !== panel; });
  directories.forEach(el => { el.hidden = el.dataset.directory !== panel.dataset.view; });
  routeLinks.forEach(el => {
    if (el.dataset.route === panel.dataset.view) el.setAttribute("aria-current", "page");
    else el.removeAttribute("aria-current");
  });
  if (key === "contents") {
    mastMenu.open = true;
    mastMenu.querySelector(":scope > summary").focus();
  }
  if (!target) {
    if (shouldScroll && !key) window.scrollTo(0,0);
    return;
  }
  const quickTopic = target.closest(".quick-topic");
  if (quickTopic?.hidden) {
    quickSearch.value = "";
    filterTopics();
  }
  if (target.matches(".exam-year")) target.open = true;
  for (let parent = target.parentElement; parent; parent = parent.parentElement) {
    if (parent.tagName === "DETAILS") parent.open = true;
  }
  if (shouldScroll) requestAnimationFrame(() => target.scrollIntoView());
}
document.addEventListener("click", event => {
  const link = event.target.closest("a[href^='#']");
  if (!mastMenu.contains(event.target) || link) mastMenu.open = false;
  if (link && link.hash === location.hash) {
    event.preventDefault();
    showLocation(true);
  }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && mastMenu.open) {
    mastMenu.open = false;
    mastMenu.querySelector(":scope > summary").focus();
  }
});
window.addEventListener("hashchange", () => showLocation(true));
showLocation(Boolean(location.hash));

const reviewPrint = () => {
  mastMenu.open = false;
  window.print();
};
document.getElementById("print").addEventListener("click", reviewPrint);
document.getElementById("quick-print").addEventListener("click", reviewPrint);
let hiddenDuringFilter = [];
let collapsedYearsForPrint = [];
window.addEventListener("beforeprint", () => {
  if (!document.getElementById("quick").hidden) {
    hiddenDuringFilter = quickTopics.filter(topic => topic.hidden);
    hiddenDuringFilter.forEach(topic => { topic.hidden = false; });
  }
  if (!document.getElementById("finals").hidden) {
    collapsedYearsForPrint = [...document.querySelectorAll(".exam-year:not([open])")];
    collapsedYearsForPrint.forEach(year => { year.open = true; });
  }
});
window.addEventListener("afterprint", () => {
  hiddenDuringFilter.forEach(topic => { topic.hidden = true; });
  collapsedYearsForPrint.forEach(year => { year.open = false; });
  hiddenDuringFilter = [];
  collapsedYearsForPrint = [];
});
