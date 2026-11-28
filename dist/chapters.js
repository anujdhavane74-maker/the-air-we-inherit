"use strict";

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

function drawParticles(container, count, position) {
  const fragment = document.createDocumentFragment();
  for (let index = 0; index < count; index++) {
    const dot = document.createElement("i");
    const { x, y, color } = position(index);
    dot.style.setProperty("--x", `${x}%`);
    dot.style.setProperty("--y", `${y}%`);
    if (color) dot.style.setProperty("--particle", color);
    fragment.append(dot);
  }
  container.replaceChildren(fragment);
}

function city(module, selection) {
  const frame = module.querySelector(".schematic");
  const particles = frame.querySelector(".particles");
  let previous;
  function paint() {
    const progress = reducedMotion.matches
      ? 0.65
      : Math.max(0, Math.min(1, (innerHeight - frame.getBoundingClientRect().top) / (innerHeight * 0.8)));
    const count = Math.round(8 + progress * 32);
    if (count === previous) return;
    previous = count;
    const pin = module.querySelector('[data-pick="' + selection + '"]');
    const bounds = frame.getBoundingClientRect();
    const marker = pin.getBoundingClientRect();
    const originX = (marker.left + marker.width / 2 - bounds.left) / bounds.width * 100;
    const originY = (marker.top - bounds.top) / bounds.height * 100;
    drawParticles(particles, count, index => ({
      x: Math.min(97, originX + (index * 11 % 25) * (0.3 + progress * 0.7)),
      y: Math.max(3, originY - (index * 17 % 68) * (0.22 + progress * 0.78)),
    }));
  }
  paint();
  return paint;
}

function particleJourney(module) {
  const map = module.querySelector(".particle-map");
  const marker = map.querySelector(".particle-stop");
  const segments = [...map.querySelectorAll(".breath-route path")];
  const ends = [0];
  for (const path of segments) ends.push(ends[ends.length - 1] + path.getTotalLength());
  let distance = 0;
  let frame;
  let target = 0;

  function draw(value) {
    distance = value;
    const next = ends.findIndex((end, i) => i > 0 && end >= value);
    const segment = Math.max(0, next - 1);
    const point = segments[segment].getPointAtLength(value - ends[segment]);
    marker.setAttribute("transform", `translate(${point.x} ${point.y})`);
    segments.forEach((path, i) => {
      const length = ends[i + 1] - ends[i];
      path.style.strokeDasharray = String(length);
      path.style.strokeDashoffset = String(length - Math.max(0, Math.min(length, value - ends[i])));
    });
  }

  function settle() {
    cancelAnimationFrame(frame);
    draw(target);
  }
  reducedMotion.addEventListener("change", settle);
  document.addEventListener("visibilitychange", () => { if (document.hidden) settle(); });
  return function select(stage) {
    cancelAnimationFrame(frame);
    const last = ends.length - 1;
    target = ends[Math.min(stage, last)];
    map.classList.toggle("beyond-lungs", stage > last);
    const start = distance;
    if (start === target || reducedMotion.matches || stage > last) return settle();
    const duration = Math.min(1100, 350 + Math.abs(target - start) * 4);
    const began = performance.now();
    function advance(now) {
      const t = Math.max(0, Math.min(1, (now - began) / duration));
      draw(t === 1 ? target : start + (target - start) * t * t * (3 - 2 * t));
      if (t < 1) frame = requestAnimationFrame(advance);
    }
    frame = requestAnimationFrame(advance);
  };
}

for (const module of document.querySelectorAll("[data-picker]")) {
  const controls = [...module.querySelectorAll("[data-pick]")];
  const panels = [...module.querySelectorAll("[data-panel]")];
  const selectParticle = module.hasAttribute("data-particle") ? particleJourney(module) : null;
  let paintCity;
  let framePending = false;
  function show(selection) {
    controls.forEach(control => control.setAttribute("aria-pressed", String(control.dataset.pick === selection)));
    panels.forEach(panel => { panel.hidden = panel.dataset.panel !== selection; });
    if (module.hasAttribute("data-city")) paintCity = city(module, Number(selection));
    if (selectParticle) selectParticle(Number(selection));
  }
  controls.forEach(control => {
    control.addEventListener("click", () => show(control.dataset.pick));
    if (module.hasAttribute("data-city")) {
      control.addEventListener("pointerenter", event => {
        if (event.pointerType === "mouse") show(control.dataset.pick);
      });
    }
  });
  show(controls[0].dataset.pick);
  if (module.hasAttribute("data-city")) {
    const update = () => {
      if (framePending) return;
      framePending = true;
      requestAnimationFrame(() => {
        framePending = false;
        paintCity();
      });
    };
    addEventListener("scroll", update, { passive: true });
    reducedMotion.addEventListener("change", update);
  }
}

for (const module of document.querySelectorAll("[data-jar]")) {
  const sources = [];
  const result = module.querySelector("[data-result]");
  const colors = ["#e4fa62", "#ffc37a", "#b8e5de", "#efad92", "#d3baff"];
  const add = [...module.querySelectorAll("[data-add]")];
  function update() {
    drawParticles(module.querySelector(".particles"), sources.length * 6, index => ({
      x: 5 + index * 53 % 90,
      y: 12 + index * 29 % 79,
      color: colors[sources[Math.floor(index / 6)]],
    }));
    const counts = add.map((button, index) => {
      const total = sources.filter(value => value === index).length;
      return total ? button.textContent + " × " + total : "";
    }).filter(Boolean);
    module.querySelector("[data-undo]").disabled = !sources.length;
    result.textContent = sources.length
      ? "In your jar: " + counts.join(", ") + ". Equal symbol counts illustrate accumulation only."
      : "An empty jar. Real sources emit different amounts.";
    add.forEach(button => { button.disabled = sources.length >= 12; });
  }
  add.forEach(button => button.addEventListener("click", () => {
    sources.push(Number(button.dataset.add));
    update();
  }));
  module.querySelector("[data-undo]").addEventListener("click", () => {
    sources.pop();
    update();
  });
  module.querySelector("[data-reset]").addEventListener("click", () => {
    sources.length = 0;
    update();
  });
  module.querySelector(".controls").hidden = false;
}

for (const module of document.querySelectorAll("[data-winter]")) {
  const wind = module.querySelector("[data-wind]");
  const layer = module.querySelector("[data-layer]");
  const result = module.querySelector("[data-result]");
  function draw(area, depth, strength) {
    const ceiling = 83 - depth * 13;
    area.style.setProperty("--ceiling", `${ceiling}%`);
    drawParticles(area.querySelector(".particles"), 34, index => ({
      x: 7 + (index * 41 % 97) * (0.35 + strength * 0.11),
      y: ceiling + (index * 27 % 100) / 100 * (87 - ceiling),
    }));
  }
  function update() {
    const strength = Number(wind.value);
    const depth = Number(layer.value);
    draw(module.querySelector(".model"), depth, strength);
    result.textContent = `Wind ${strength} of 5, mixing depth ${depth} of 5. ${strength + depth <= 5 ? "Particles remain more concentrated near the ground." : "Particles can disperse through more space."}`;
  }
  draw(module.querySelector(".open-air"), 5, 5);
  draw(module.querySelector(".capped-air"), 1, 1);
  [wind, layer].forEach(slider => slider.addEventListener("input", update));
  for (const button of module.querySelectorAll("[data-sky]")) {
    button.addEventListener("click", () => {
      const setting = button.dataset.sky === "open" ? "5" : "1";
      wind.value = setting;
      layer.value = setting;
      update();
    });
  }
  module.querySelector("[data-winter-controls]").hidden = false;
  update();
}

for (const module of document.querySelectorAll("[data-policy]")) {
  const details = [...module.querySelectorAll(".policy-details details")];
  const list = module.querySelector("[data-combination]");
  const result = module.querySelector("[data-result]");
  const options = [...module.querySelectorAll("input")];
  function update() {
    const selected = options.filter(option => option.checked);
    list.replaceChildren(...selected.map(option => {
      const panel = details[Number(option.value)];
      const item = document.createElement("li");
      item.textContent = `${panel.querySelector("summary").textContent} — targets ${panel.querySelector("dd").textContent}.`;
      return item;
    }));
    result.textContent = selected.length
      ? `${selected.length} selected. Open an intervention below for partners, tradeoffs and evidence. The combination has no modelled AQI estimate.`
      : "Select policies to see which sources and delivery partners they bring together.";
  }
  options.forEach(option => option.addEventListener("change", update));
  update();
}

for (const module of document.querySelectorAll("[data-plan]")) {
  const output = module.querySelector("textarea");
  const status = module.querySelector("[role='status']");
  const options = [...module.querySelectorAll("input")];
  const download = module.querySelector("[data-download]");
  const copy = module.querySelector("[data-copy]");
  function update() {
    const selected = options.filter(option => option.checked);
    output.value = selected.length
      ? ["My Clean Air Action Plan", "", ...selected.map(option => `- ${option.value}`)].join("\n")
      : "";
    copy.disabled = download.disabled = !selected.length;
    status.textContent = "";
  }
  options.forEach(option => option.addEventListener("change", update));
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(output.value);
      status.textContent = "Plan copied.";
    } catch {
      output.focus();
      output.select();
      status.textContent = "Plan selected. Use your device’s copy shortcut.";
    }
  });
  download.addEventListener("click", () => {
    const url = URL.createObjectURL(new Blob([output.value], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "my-clean-air-plan.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = "Plan download started.";
  });
  module.querySelector(".controls").hidden = false;
  module.querySelector("[data-plan-output]").hidden = false;
  update();
}
