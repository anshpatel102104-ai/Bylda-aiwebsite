// Shared with the marketing site. Keep the real select as the form, validation,
// autofill and change-event boundary, including for options loaded after mount.
function eligible(node: EventTarget | null): node is HTMLSelectElement {
  return (
    node instanceof HTMLSelectElement &&
    !node.multiple &&
    node.size <= 1 &&
    !node.matches(":disabled, [aria-hidden=true], [data-native-picker]") &&
    !!node.options.length
  );
}

function clearPointerReturn(this: HTMLSelectElement) {
  delete this.dataset.pointerReturn;
}

function optionEnabled(option: HTMLOptionElement) {
  return !option.disabled && !option.closest("optgroup[disabled]");
}

function showOptions(field: HTMLSelectElement, release: () => void, initialKey?: string) {
  const list = document.createElement("div");
  list.className = "by-picker";
  list.id = "bylda-option-list";
  list.tabIndex = -1;
  list.popover = "manual";
  list.setAttribute("role", "listbox");
  const label = field.labels?.[0]?.cloneNode(true) as HTMLElement | undefined;
  label?.querySelectorAll("select").forEach((node) => node.remove());
  const labelledBy = field.getAttribute("aria-labelledby");
  if (labelledBy) list.setAttribute("aria-labelledby", labelledBy);
  else
    list.setAttribute(
      "aria-label",
      field.getAttribute("aria-label") || label?.textContent?.trim() || field.name || "Options",
    );

  const rows: { option: HTMLOptionElement; row: HTMLElement }[] = [];
  let container: HTMLElement = list;
  let group: HTMLOptGroupElement | null = null;
  for (const option of field.options) {
    const parent = option.closest("optgroup");
    if (option.hidden || parent?.hidden) continue;
    if (parent !== group) {
      group = parent;
      container = list;
      if (group) {
        container = document.createElement("div");
        container.setAttribute("role", "group");
        container.setAttribute("aria-label", group.label);
        const title = document.createElement("div");
        title.className = "by-picker-group";
        title.textContent = group.label;
        container.append(title);
        list.append(container);
      }
    }
    const row = document.createElement("div");
    row.id = list.id + "-" + option.index;
    row.className = "by-choice";
    row.setAttribute("role", "option");
    row.setAttribute("aria-selected", String(option.selected));
    row.textContent = option.label;
    container.append(row);
    if (optionEnabled(option)) rows.push({ option, row });
    else row.setAttribute("aria-disabled", "true");
  }
  if (!rows.length) return;
  if (initialKey) list.dataset.keyboard = "";

  // Keep focus and events inside the original modal, even across clipping and transforms.
  (field.closest("dialog,[role=dialog]") || document.body).append(list);
  const session = new AbortController();
  const { signal } = session;
  const previousControls = field.getAttribute("aria-controls");
  const previousExpanded = field.getAttribute("aria-expanded");
  field.setAttribute("aria-expanded", "true");
  field.setAttribute("aria-controls", list.id);
  field.dataset.picking = "";
  const smooth = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
  let active = -1;
  let query = "";
  let lastTyped = 0;
  let frame = 0;
  const changes = new MutationObserver(() => {
    if (
      !eligible(field) ||
      !field.isConnected ||
      !list.isConnected ||
      !field.getClientRects().length
    )
      close(false);
  });
  const options = new MutationObserver(() => close(true));
  function close(restore: boolean) {
    if (signal.aborted) return;
    release();
    session.abort();
    changes.disconnect();
    options.disconnect();
    cancelAnimationFrame(frame);
    delete field.dataset.picking;
    if (previousExpanded === null) field.removeAttribute("aria-expanded");
    else field.setAttribute("aria-expanded", previousExpanded);
    if (previousControls === null) field.removeAttribute("aria-controls");
    else field.setAttribute("aria-controls", previousControls);
    list.remove();
    if (restore && field.isConnected) {
      if (!list.hasAttribute("data-keyboard")) {
        field.dataset.pointerReturn = "";
        field.addEventListener("blur", clearPointerReturn, { once: true });
      }
      field.focus({ preventScroll: true });
    }
  }
  function position() {
    const box = field.getBoundingClientRect();
    const vv = window.visualViewport;
    const top = vv?.offsetTop ?? 0;
    const left = vv?.offsetLeft ?? 0;
    const width = vv?.width ?? document.documentElement.clientWidth;
    const height = vv?.height ?? window.innerHeight;
    if (box.bottom < top || box.top > top + height) return close(false);
    const above = box.top - top - 18;
    const below = top + height - box.bottom - 18;
    const minimum = field.classList.contains("by-playback-speed") ? 120 : 212;
    const menuWidth = Math.min(Math.max(box.width, minimum), width - 24);
    list.style.width = menuWidth + "px";
    list.style.left = Math.max(left + 12, Math.min(box.left, left + width - menuWidth - 12)) + "px";
    const flip = below < Math.min(320, list.scrollHeight + 2) && above > below;
    list.dataset.side = flip ? "top" : "bottom";
    list.style.maxHeight = Math.min(320, Math.max(0, flip ? above : below)) + "px";
    list.style.top = (flip ? box.top - list.offsetHeight - 6 : box.bottom + 6) + "px";
  }
  function follow(event: Event) {
    if (event.target === list) return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(position);
  }
  function point(index: number, scroll = true, animate = true) {
    const next = rows[index];
    if (!next || index === active) return;
    if (active >= 0) delete rows[active].row.dataset.pointed;
    active = index;
    next.row.dataset.pointed = "";
    list.setAttribute("aria-activedescendant", next.row.id);
    if (scroll) {
      const start = next.row.offsetTop - 5;
      const end = next.row.offsetTop + next.row.offsetHeight + 5;
      const target =
        start < list.scrollTop
          ? start
          : end > list.scrollTop + list.clientHeight
            ? end - list.clientHeight
            : null;
      if (target !== null) {
        if (smooth && animate && list.scrollTo) list.scrollTo({ top: target, behavior: "smooth" });
        else list.scrollTop = target;
      }
    }
  }
  function commit(index: number) {
    const option = rows[index]?.option;
    close(true);
    if (
      !option ||
      !eligible(field) ||
      !field.contains(option) ||
      !optionEnabled(option) ||
      option.selected
    )
      return;
    field.selectedIndex = option.index;
    field.dispatchEvent(new Event("input", { bubbles: true }));
    field.dispatchEvent(new Event("change", { bubbles: true }));
  }
  function move(key: string) {
    const jump = Math.max(1, Math.floor(list.clientHeight / (rows[0].row.offsetHeight || 42)) - 1);
    switch (key) {
      case "Home":
        return point(0);
      case "End":
        return point(rows.length - 1);
      case "PageDown":
        return point(Math.min(rows.length - 1, active + jump));
      case "PageUp":
        return point(Math.max(0, active - jump));
      case "ArrowDown":
        return point(Math.min(rows.length - 1, active + 1));
      case "ArrowUp":
        return point(Math.max(0, active - 1));
    }
    const now = performance.now();
    query = (now - lastTyped < 650 ? query : "") + key.toLocaleLowerCase();
    lastTyped = now;
    const repeat = [...query].every((char) => char === query[0]);
    const prefix = repeat ? query[0] : query;
    for (let i = 0; i < rows.length; i++) {
      const index = (active + i + Number(repeat)) % rows.length;
      if (rows[index].option.label.trim().toLocaleLowerCase().startsWith(prefix))
        return point(index);
    }
  }
  function keydown(event: KeyboardEvent) {
    if (event.isComposing || event.ctrlKey || event.metaKey) return;
    const key = event.key;
    if (key === "Tab") {
      close(true);
      return;
    }
    if (
      key.length !== 1 &&
      !["Escape", "Enter", "ArrowUp", "ArrowDown", "Home", "End", "PageDown", "PageUp"].includes(
        key,
      )
    )
      return;
    event.preventDefault();
    event.stopPropagation();
    if (key === "Escape") close(true);
    else if (key === "Enter" || key === " ") commit(active);
    else {
      list.dataset.keyboard = "";
      move(key);
    }
  }
  function outside(event: Event) {
    if (event.target !== field && !list.contains(event.target as Node)) close(false);
  }
  function rowIndex(event: Event) {
    return rows.findIndex(({ row }) => row === event.target);
  }
  list.addEventListener(
    "pointerover",
    (e) => {
      if (e.pointerType === "mouse") {
        delete list.dataset.keyboard;
        point(rowIndex(e), false);
      }
    },
    { signal },
  );
  list.addEventListener("mousedown", (e) => e.preventDefault(), { signal });
  list.addEventListener(
    "click",
    (e) => {
      const index = rowIndex(e);
      if (index >= 0) commit(index);
    },
    { signal },
  );
  window.addEventListener("keydown", keydown, { capture: true, signal });
  document.addEventListener("pointerdown", outside, { capture: true, signal });
  document.addEventListener("focusin", outside, { capture: true, signal });
  window.addEventListener("scroll", follow, { capture: true, signal });
  window.addEventListener("resize", follow, { signal });
  window.visualViewport?.addEventListener("resize", follow, { signal });
  window.visualViewport?.addEventListener("scroll", follow, { signal });
  window.addEventListener("blur", () => close(false), { signal });
  field.form?.addEventListener("reset", () => close(false), { signal });
  changes.observe(document.body, { childList: true, subtree: true });
  options.observe(field, {
    childList: true,
    attributes: true,
    characterData: true,
    subtree: true,
    attributeFilter: ["disabled", "hidden", "value", "label"],
  });
  list.showPopover();
  position();
  list.focus({ preventScroll: true });
  const selected = rows.findIndex(({ option }) => option.selected);
  point(Math.max(selected, 0), true, false);
  if (
    initialKey &&
    ((initialKey.length === 1 && initialKey !== " ") ||
      initialKey === "Home" ||
      initialKey === "End")
  )
    move(initialKey);
  return close;
}

export function installByldaPickers() {
  // Browser picker remains usable before hydration, in forced colors and on older platforms.
  if (typeof HTMLElement.prototype.showPopover !== "function") return;
  const root = new AbortController();
  const capture = { capture: true, signal: root.signal };
  let dismiss: ReturnType<typeof showOptions>;
  function canOpen(node: EventTarget | null): node is HTMLSelectElement {
    return eligible(node) && !window.matchMedia("(forced-colors: active)").matches;
  }
  function open(field: HTMLSelectElement, key?: string) {
    const toggle = field.hasAttribute("data-picking");
    dismiss?.(false);
    dismiss = undefined;
    if (toggle) return field.focus({ preventScroll: true });
    dismiss = showOptions(
      field,
      () => {
        dismiss = undefined;
      },
      key,
    );
  }
  document.addEventListener(
    "mousedown",
    (event) => {
      if (event.button === 0 && canOpen(event.target)) event.preventDefault();
    },
    capture,
  );
  document.addEventListener(
    "click",
    (event) => {
      if (event.button !== 0 || !canOpen(event.target)) return;
      event.preventDefault();
      open(event.target);
    },
    capture,
  );
  document.addEventListener(
    "keydown",
    (event) => {
      if (event.target instanceof HTMLSelectElement) delete event.target.dataset.pointerReturn;
      if (!canOpen(event.target) || event.ctrlKey || event.metaKey || event.isComposing) return;
      if (
        ["Enter", " ", "ArrowDown", "ArrowUp", "F4"].includes(event.key) ||
        event.key.length === 1 ||
        ["Home", "End"].includes(event.key)
      ) {
        event.preventDefault();
        event.stopPropagation();
        open(event.target, event.key);
      }
    },
    capture,
  );
  return () => {
    root.abort();
    dismiss?.(false);
  };
}
