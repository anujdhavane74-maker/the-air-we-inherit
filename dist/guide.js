"use strict";

const progressKey = "air-inherit.completed.v1";
function readCompleted() {
  try {
    const stored = JSON.parse(localStorage.getItem(progressKey) || "[]");
    return new Set(Array.isArray(stored) ? stored.filter(value => typeof value === "string") : []);
  } catch {
    return new Set();
  }
}

const study = document.querySelector("[data-wind-study]");
if (study) {
  const notes = {
    still: "In still air, particles linger close to their source.",
    breeze: "A breeze carries particles downwind. People farther along the street may breathe them.",
    strong: "A stronger wind spreads this plume farther. Upwind pollution can also arrive with the wind."
  };
  const particles = study.querySelector(".moving-air");
  for (let i = 0; i < 42; i++) {
    const dot = document.createElement("i");
    dot.style.setProperty("--dx", (i * 37 % 89) / 100);
    dot.style.setProperty("--dy", (i * 19 % 53) / 100);
    dot.style.setProperty("--delay", `-${i % 9 * .13}s`);
    particles.append(dot);
  }
  const controls = [...study.querySelectorAll("[data-breeze]")];
  function changeWind(value) {
    study.dataset.condition = value;
    study.querySelector("[data-wind-note]").textContent = notes[value];
    controls.forEach(control => control.setAttribute("aria-pressed", String(control.dataset.breeze === value)));

  }
  controls.forEach(control => control.addEventListener("click", () => changeWind(control.dataset.breeze)));
  changeWind("still");
}

const directory = document.querySelector("[data-directory]");
if (directory) {
  const controls = [...directory.querySelectorAll("[data-track]")];
  const panels = [...directory.querySelectorAll("[data-track-panel]")];
  function select(group) {
    controls.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.track === group)));
    panels.forEach(panel => {panel.hidden = panel.dataset.trackPanel !== group;});
  }
  controls.forEach(button => button.addEventListener("click", () => {
    select(button.dataset.track);
    const url = new URL(location.href);
    url.searchParams.set("path", button.dataset.track);
    history.replaceState(null, "", url);
  }));
  directory.querySelector(".track-controls").hidden = false;
  const requested = new URLSearchParams(location.search).get("path");
  select(controls.some(button => button.dataset.track === requested) ? requested : "0");
  function showProgress() {
    const completed = readCompleted();
    const links = [...directory.querySelectorAll("[data-chapter-link]")];
    let count = 0;
    for (const link of links) {
      const done = completed.has(link.dataset.chapterLink);
      link.classList.toggle("finished", done);
      link.querySelector(".row-end").textContent = done ? "✓" : "↗";
      if (done) count++;
      const name = link.querySelector("strong").textContent;
      link.setAttribute("aria-label", done ? `${name}, completed` : name);
    }
    const progress = directory.querySelector("[data-progress]");
    progress.textContent = `${count} of ${links.length} chapters completed`;
    progress.hidden = count === 0;
  }
  showProgress();
  window.addEventListener("pageshow", showProgress);
}

const completeButton = document.querySelector("[data-complete]");
if (completeButton) {
  let completed = readCompleted();
  const route = completeButton.dataset.complete;
  function render() {
    const done = completed.has(route);
    completeButton.textContent = done ? "Chapter completed ✓" : "Mark chapter complete";
    completeButton.setAttribute("aria-pressed", String(done));
    completeButton.hidden = false;
  }
  completeButton.addEventListener("click", () => {
    if (completed.has(route)) completed.delete(route);
    else completed.add(route);
    try { localStorage.setItem(progressKey, JSON.stringify([...completed])); } catch { /* In-memory progress is still available on this page. */ }
    render();
  });
  render();
  window.addEventListener("storage", event => {
    if (event.key === progressKey) {completed = readCompleted(); render();}
  });
}
for (const quiz of document.querySelectorAll("[data-quiz]")) {
  const choices = [...quiz.querySelectorAll("[data-answer]")];
  quiz.querySelector(".controls").hidden = false;
  choices.forEach(choice => choice.addEventListener("click", () => {
    choices.forEach(button => button.setAttribute("aria-pressed", String(button === choice)));
    const correct = choices.find(button => button.dataset.answer === "true");
    quiz.querySelector("[data-feedback]").textContent = choice === correct
      ? "That’s right."
      : "The best-supported answer is “" + correct.textContent + "”.";
    quiz.querySelector("[data-explanation]").open = true;
  }));
}
