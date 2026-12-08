(() => {
  "use strict";
  const data = JSON.parse(document.getElementById("data").textContent);
  const one = (s, root = document) => root.querySelector(s);
  const all = (s, root = document) => [...root.querySelectorAll(s)];
  function el(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  }
  function read(key) {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return value && typeof value === "object" && !Array.isArray(value) ? value : {};
    } catch { return {}; }
  }
  function save(key, obj) {
    try { localStorage.setItem(key, JSON.stringify(obj)); } catch { /* 本次打开时仍可作答。 */ }
  }
  const menu = one(".contents");
  const directories = all("[data-directory]", menu);
  document.addEventListener("click", event => {
    if (!menu.contains(event.target) || event.target.closest(".contents nav a, .contents .search-trigger")) menu.open = false;
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.open) {
      menu.open = false;
      one("summary", menu).focus();
    }
  });
  const panels = all("main [data-pane]");
  const navLinks = all(".panel-nav a");
  function revealAnchor() {
    const hash = location.hash.slice(1);
    const target = (hash && document.getElementById(hash)) || one("#learn");
    const pane = target.closest("[data-pane]") || one("#learn");
    panels.forEach(panel => { panel.hidden = panel !== pane; });
    directories.forEach(directory => { directory.hidden = directory.dataset.directory !== pane.id; });
    navLinks.forEach(link => {
      if (link.hash === "#" + pane.id) link.setAttribute("aria-current","page");
      else link.removeAttribute("aria-current");
    });
    for (let part=target;part;part=part.parentElement) {
      if (part.tagName === "DETAILS" && !part.open) part.open = true;
    }
    const position = target.matches("#exams .exam-paper, #exams .exam-set, .exercises")
      ? target.closest("details.group")
      : target;
    const title = position.matches("h1,h2,h3,h4,h5")
      ? position
      : position.querySelector(":scope > h1, :scope > h2, :scope > h3, :scope > summary");
    if (title && hash) {
      title.tabIndex = -1;
      title.focus({preventScroll:true});
    }
    if (target === pane) window.scrollTo(0,0);
    else position.scrollIntoView({block:"start"});
  }
  window.addEventListener("hashchange",revealAnchor);
  document.addEventListener("click", event => {
    const link = event.target.closest('a[href^="#"]');
    if (link && link.hash === location.hash) requestAnimationFrame(revealAnchor);
  });
  function makeTable(cols,rows) {
    const wrap=el("div",undefined,"table-frame"), table=el("table"), head=el("thead"), body=el("tbody"), row=el("tr");
    for (const label of cols) {
      const th=el("th",label); th.scope="col"; row.append(th);
    }
    head.append(row);
    for (const values of rows) {
      const tr=el("tr");
      for (const value of values) {
        const td=el("td");
        if (value===null) td.append(el("i","NULL","null"));
        else td.textContent=String(value);
        tr.append(td);
      }
      body.append(tr);
    }
    table.append(head,body); wrap.append(table);
    return wrap;
  }
  document.addEventListener("click", event => {
    const opt=event.target.closest("[data-option]");
    if (!opt) return;
    const field=opt.closest(".quiz");
    const q=data.quizzes[field.id], index=Number(opt.dataset.option), ok=index===q.correct;
    all("[data-option]",field).forEach(b=>{
      b.classList.remove("correct","wrong");
      b.setAttribute("aria-pressed",String(b===opt));
    });
    opt.classList.add(ok?"correct":"wrong");
    const feedback=one(".feedback",field);
    feedback.textContent=q.reasons[index];
    feedback.classList.toggle("bad",!ok);
  });

  const filterButtons=all("[data-alg]");
  const picked=data.sc.filter(r=>r[1]==="C2");
  filterButtons.forEach(btn=>btn.addEventListener("click",()=>{
    filterButtons.forEach(b=>b.setAttribute("aria-pressed",String(b===btn)));
    const step=Number(btn.dataset.alg);
    const rows=step===0?data.sc:step===1?picked:[...new Set(picked.map(r=>r[0]))].map(s=>[s]);
    one("#alg-result").replaceChildren(makeTable(step===2?["Sno · 学号"]:["Sno · 学号","Cno · 课号","Grade · 成绩"],rows));
  }));
  const letters=[..."SCDLG"], toggles=all("[data-attr]");
  function closure() {
    const start=new Set(toggles.filter(b=>b.getAttribute("aria-pressed")==="true").map(b=>b.dataset.attr));
    const known=new Set(start), used=[];
    let changed;
    do {
      changed=false;
      for(const [left,right] of [["S","D"],["D","L"],["SC","G"]]) {
        if([...left].every(x=>known.has(x)) && !known.has(right)) {
          used.push(left+" → "+right);known.add(right);changed=true;
        }
      }
    } while(changed);
    const fmt=s=>"{"+letters.filter(x=>s.has(x)).join(", ")+"}";
    const missing=letters.filter(x=>!known.has(x));
    const verdict=missing.length?"还缺 "+missing.join("、")+"。":start.size===2?"覆盖整行，去掉 S 或 C 都不行，所以是候选码。":"覆盖整行，但还含有可去掉的属性。";
    const path=used.length?"用到 "+used.join(" 和 ")+"。":"";
    one("#closure-out").textContent=fmt(start)+"⁺ = "+fmt(known)+"。"+path+verdict;
  }
  toggles.forEach(b=>b.addEventListener("click",()=>{b.setAttribute("aria-pressed",String(b.getAttribute("aria-pressed")!=="true"));closure();}));
  closure();
  function quorum() {
    const n=Number(one("#qn").value);
    for(const sel of [one("#qr"),one("#qw")]) {
      const value=Math.min(n,Math.max(1,Number(sel.value)));
      if(sel.options.length!==n) {
        sel.replaceChildren();
        for(let i=1;i<=n;i++) sel.add(new Option(i,i));
      }
      sel.value=String(value);
    }
    const r=Number(one("#qr").value), w=Number(one("#qw").value);
    const overlap=Math.max(0,r+w-n);
    const pair=overlap?"读与写至少相交 "+overlap+" 个副本。":"这次读可能完全错过已写的副本。";
    const writes=2*w>n?"两次写的确认集合也必相交。":"两次写的确认集合可能错开。";
    one("#quorum-out").textContent="R + W = "+(r+w)+"，N = "+n+"。"+pair+writes;
  }
  [one("#qn"),one("#qr"),one("#qw")].forEach(x=>x.addEventListener("change",quorum));quorum();

  const answers=read("dbprimer.v1.answers"), drafts=read("dbprimer.flow.sql");
  all("[data-answer]").forEach(box=>{
    if(typeof answers[box.dataset.answer]==="string") box.value=answers[box.dataset.answer];
    box.addEventListener("input",()=>{answers[box.dataset.answer]=box.value;save("dbprimer.v1.answers",answers);});
  });

  // 同一页可有多段 SQL，各段独立执行；修改中的语句不会接收旧结果。
  function freshEngine() {
    return new Worker("./sqlite-worker.js");
  }
  function translate(msg) {
    const hints=[[/no such column/i,"核对列名和单引号。"],[/no such table/i,"请核对表名；自建表要和查询放在同一次运行中。"],[/foreign key constraint/i,"这项引用找不到对应的记录，或要删除的记录仍被引用。"],[/unique constraint/i,"这组键值已经存在。"],[/check constraint/i,"这个值不符合表上的 CHECK 约束。"],[/not null/i,"必填列缺少值。"],[/ambiguous column/i,"两张表有同名列，用表名或别名指明是哪一列。"],[/syntax error|incomplete input/i,"检查关键字、括号和逗号。这里使用 SQLite 语法。"]];
    const entry=hints.find(([rx])=>rx.test(msg));
    return entry?entry[1]+" "+msg:msg;
  }
  all(".sql").forEach(panel=>{
    const box=one("textarea",panel), runBtn=one(".run",panel), restore=one(".restore",panel), output=one(".sql-output",panel);
    const key=panel.id;
    let current=null, timer=null;
    if(typeof drafts[key]==="string") box.value=drafts[key];
    restore.hidden=box.value===box.defaultValue;
    function stop() {
      clearTimeout(timer);
      if(current){current.terminate();current=null;}
      runBtn.disabled=false;runBtn.textContent="运行 SQL";
    }
    function changed() {
      stop();output.replaceChildren();
      restore.hidden=box.value===box.defaultValue;
      if(restore.hidden) delete drafts[key];else drafts[key]=box.value;
      save("dbprimer.flow.sql",drafts);
    }
    box.addEventListener("input",changed);
    restore.addEventListener("click",()=>{box.value=box.defaultValue;changed();box.focus();});
    function execute() {
      stop();
      const sql=box.value.trim();
      if(!sql){output.replaceChildren(el("p","先在上面写一条 SQL。"));return;}
      output.replaceChildren();runBtn.disabled=true;runBtn.textContent="运行中…";
      try {
        const worker=freshEngine();current=worker;
        worker.onmessage=({data:msg})=>{
          if(current!==worker)return;
          stop();
          if(msg.error) {output.append(el("p",translate(msg.error),"error"));return;}
          if(!msg.results.length) output.append(el("p",msg.statementCount?"语句已执行。把 SELECT 写在同一段末尾，就能查看修改后的数据。":"没有可执行的语句。"));
          msg.results.forEach(result=>{
            output.append(makeTable(result.columns,result.rows));
            if(!result.rows.length) output.append(el("p","没有匹配的行。"));
            if(result.clipped) output.append(el("p","这里显示前 100 行。"));
          });
        };
        worker.onerror=e=>{
          if(current!==worker)return;
          stop();output.replaceChildren(el("p",e.message||"浏览器无法启动 SQLite。","error"));
        };
        timer=setTimeout(()=>{
          if(current!==worker)return;
          stop();output.replaceChildren(el("p","这次查询耗时较长，已停止。可缩小查询范围后再运行。","error"));
        },10000);
        worker.postMessage({id:1,sql,seed:data.seed});
      } catch(e) {stop();output.replaceChildren(el("p",String(e.message||e),"error"));}
    }
    runBtn.addEventListener("click",execute);
    box.addEventListener("keydown",e=>{
      if(e.key==="Enter"&&(e.ctrlKey||e.metaKey)&&!runBtn.disabled){e.preventDefault();execute();}
    });
  });
  let printOpened=[];
  window.addEventListener("beforeprint",()=>{
    if(!printOpened.length)printOpened=all("main .lab-section details:not([open])");
    printOpened.forEach(d=>d.open=true);
  });
  window.addEventListener("afterprint",()=>{printOpened.forEach(d=>d.open=false);printOpened=[];});
  document.documentElement.classList.add("enhanced");
  revealAnchor();
})();
