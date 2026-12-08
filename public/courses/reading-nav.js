(() => {
  const reader = document.querySelector(".review-reader");
  const menu = reader.querySelector(".review-contents");
  const panels = [...reader.querySelectorAll("[data-review-panel]")];
  const modes = [...reader.querySelectorAll("[data-review-mode]")];
  const routes = [...reader.querySelectorAll("[data-review-route]")];
  const menus = [...menu.querySelectorAll("[data-review-list]")];
  const offsets = new Map();
  const entryKey = () => Date.now().toString(36) + Math.random().toString(36);
  let entry = history.state?.reviewEntry ?? entryKey();
  let activePanel;
  let activeMode;

  function fragment(hash) {
    try { return decodeURIComponent(hash.slice(1)); }
    catch { return hash.slice(1); }
  }

  function locationChanged({ moveFocus = false, offset } = {}) {
    const target = document.getElementById(fragment(location.hash));
    const panel = target?.closest("[data-review-panel]") ?? panels[0];
    const mode = target?.closest("[data-review-mode]") ?? modes[0];
    const switched = activePanel !== panel || activeMode !== mode;
    activePanel = panel;
    activeMode = mode;

    for (const item of panels) item.hidden = item !== panel;
    for (const item of modes) item.hidden = item !== mode;
    for (const item of menus) {
      const identifier = panel.id === "questions" && mode ? mode.id : panel.id;
      item.hidden = item.dataset.reviewList !== identifier;
    }
    for (const route of routes) {
      if (route.hash === "#" + panel.id || route.hash === "#" + mode?.id) {
        route.setAttribute("aria-current", "location");
      } else {
        route.removeAttribute("aria-current");
      }
    }

    if (target) {
      for (let item = target; item && item !== reader; item = item.parentElement) {
        if (item instanceof HTMLDetailsElement) item.open = true;
      }
    }
    if (offset !== undefined) {
      scrollTo(0, offset);
    } else if (target) {
      requestAnimationFrame(() => {
        const destination = target === panel || target === mode ? panel : target;
        if (moveFocus) {
          const heading = destination.querySelector(":scope > summary, :scope > h2, :scope > h3");
          const focus = heading ?? destination;
          if (focus.tabIndex === -1 && !focus.hasAttribute("tabindex")) focus.tabIndex = -1;
          focus.focus({ preventScroll: true });
        }
        destination.scrollIntoView({ block: "start" });
      });
    } else if (switched) {
      scrollTo(0, 0);
    }
  }

  history.scrollRestoration = "manual";
  history.replaceState({ ...history.state, reviewEntry: entry }, "");
  window.addEventListener("popstate", (event) => {
    offsets.set(entry, scrollY);
    entry = event.state?.reviewEntry ?? entryKey();
    if (!event.state?.reviewEntry) history.replaceState({ ...event.state, reviewEntry: entry }, "");
    locationChanged({ offset: offsets.get(entry) });
  });
  reader.querySelector(".mast").addEventListener("mousedown", (event) => {
    // 固定页头的链接会在收到默认焦点时把阅读位置拉回顶部。
    if (event.button === 0 && event.target.closest("a[href^='#']")) event.preventDefault();
  });
  reader.addEventListener("click", (event) => {
    const link = event.target.closest("a[href^='#']");
    if (!link || link.target || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (menu.open) {
      menu.querySelector("summary").focus({ preventScroll: true });
      menu.open = false;
    }
    if (link.hash !== location.hash) {
      offsets.set(entry, scrollY);
      entry = entryKey();
      history.pushState({ reviewEntry: entry }, "", link.hash);
    }
    locationChanged({ moveFocus: true });
  });
  document.addEventListener("click", (event) => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });
  menu.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
  });
  reader.classList.add("review-ready");
  locationChanged();
})();
