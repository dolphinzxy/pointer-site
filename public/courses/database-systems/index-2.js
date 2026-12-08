(() => {
  "use strict";
  const search = document.querySelector("#site-search");
  const query = search.querySelector("input");
  const results = search.querySelector(".search-results");
  const hint = search.querySelector(".search-hint");
  const trigger = document.querySelector(".search-trigger");
  const entries = [...document.querySelectorAll('main [data-search-title]')].map(target => {
    const label = target.dataset.searchTitle;
    const description = target.dataset.searchDescription || "";
    return { id: target.id, label, description, searchable: (label + " " + description).toLowerCase() };
  });
  function updateResults() {
    const terms = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const matches = terms.length
      ? entries.filter(item => terms.every(term => item.searchable.includes(term)))
        .sort((a,b) => Number(terms.every(term => b.label.toLowerCase().includes(term))) -
                       Number(terms.every(term => a.label.toLowerCase().includes(term))))
      : entries.filter(item => ["learn","quick-review","sql-focus","practice","exam-2025a1","appendix-a"].includes(item.id));
    hint.textContent = terms.length
      ? matches.length ? "找到 " + matches.length + " 项" + (matches.length > 14 ? "，显示前 14 项。" : "。") : "没有匹配的结果。可试试「检查点」「范式」或「2025」。"
      : "";
    results.replaceChildren(...matches.slice(0,14).map(item => {
      const row = document.createElement("li");
      const link = document.createElement("a");
      link.href = "#" + item.id;
      link.textContent = item.label;
      if (item.description) {
        const desc = document.createElement("span");
        desc.textContent = item.description.slice(0,95);
        link.append(desc);
      }
      row.append(link);
      return row;
    }));
  }
  function openSearch() {
    if (!search.open) search.showModal();
    query.focus();
    query.select();
    updateResults();
  }
  if (typeof search.showModal === "function") {
    trigger.hidden = false;
    trigger.addEventListener("click", openSearch);
    window.addEventListener("keydown", event => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openSearch();
      }
    });
  }
  query.addEventListener("input", updateResults);
  query.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      event.preventDefault();
      search.close();
      document.querySelector(".contents > summary").focus();
    } else if (event.key === "Enter") {
      const first = results.querySelector("a");
      if (first) first.click();
    } else if (event.key === "ArrowDown") {
      results.querySelector("a")?.focus();
    }
  });
  results.addEventListener("click", event => {
    if (event.target.closest("a")) search.close();
  });
  search.addEventListener("click", event => {
    if (event.target === search) search.close();
  });
  document.addEventListener("click", async event => {
    const copy = event.target.closest(".copy-code");
    if (!copy) return;
    const source = copy.parentElement.querySelector("pre");
    try {
      await navigator.clipboard.writeText(source.textContent.trim());
      copy.textContent = "已复制";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(source);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copy.textContent = "已选中";
    }
    clearTimeout(copy.feedbackTimeout);
    copy.feedbackTimeout = setTimeout(() => { copy.textContent = "复制"; }, 1800);
  });
})();
