"use strict";

const $ = selector => document.querySelector(selector);
const poster = file => file.includes("/") ? file : `showcase/posters/${file}.webp`;
function caseStudy(id, title, summary, pages) {
  return {
    id, title, summary, pages, category: "Technical Art",
    cover: studies[id]?.demo?.poster || `portfolio/cases/${id}-blue.png`,
    pdf: `showcase/studies/${id}/${id}.pdf` + (id === "lptoolkit" ? "?v=blender" : "")
  };
}
const studies = {
  lptoolkit: {
    demo: {
      title: "Label Sync", duration: "00:28",
      src: "portfolio/cases/label-sync.mp4", poster: "portfolio/cases/label-sync.webp"
    },
    skills: "Blender · Python · Unity",
    challenge: "Placing the same label twice can put it on different parts of a model or show it at different times.",
    work: "I built a Blender tool that pairs each label with a point on the model and exports its position and frame range as JSON.",
    result: "Artists can retime a label once in Blender and check the same frame in the web viewer and Unity."
  },
  assetbridge: {
    skills: "Blender · Python · GLB",
    challenge: "An artist remembers a phrase from the narration, but the model is buried in a library of numbered GLB files.",
    work: "I connected Blender to a searchable library of narration scripts and model names. The add-on filters duplicate GLB filenames and imports the selected model.",
    result: "Artists can compare matches inside Blender and import only the model they need."
  },
  camkit: {
    skills: "Web 3D · TypeScript · JSON",
    challenge: "A wide shot establishes the scene but hides small details. Artists need control over where the camera moves and when it gets there.",
    work: "I built browser controls for camera targets, orbit and field of view. Artists record keyframes and preview the movement between them.",
    result: "An artist can adjust one shot and share the camera move as JSON without changing the 3D model."
  }
};
const projectCatalog = [
  {
    title: "Reactor Training VR", category: "Immersive", discipline: "VR training · Unity",
    image: "valves", alternate: "reactor", video: "videos/IM1-clean.mp4", duration: "00:50",
    story: "Inside a virtual reactor facility, trainees follow prompts as they move between stations. I worked on the 3D environment and helped bring the training sequence into Unity."
  },
  {
    title: "Perfume Product", category: "3D Production", order: 6, discipline: "Lighting · Product animation",
    image: "ocean", pair: "shore", portrait: true, video: "videos/LighitngPerfumeprodcut.mp4", duration: "00:26",
    stages: {
      Previz: "videos/LighitngPerfumeprodcutPreviz.mp4",
      Lighting: "videos/LighitngPerfumeprodcutLIGH.mp4",
      Final: "videos/LighitngPerfumeprodcut.mp4"
    },
    story: "I blocked out the camera move, then adjusted lighting and reflections to keep the blue glass visible against the water. Switch between passes to see how the shot developed."
  },
  {
    title: "MetaHuman Workflow", category: "Technical Art", discipline: "Character creation · Facial animation",
    image: "portfolio/metahuman.webp?v=workflow", alternate: "portfolio/metahuman-expressions.webp",
    video: "portfolio/metahuman.mp4", duration: "00:45",
    story: "I used a reference portrait to match the face, hair and clothing of the MetaHuman. The facial animation close-ups start at 00:20."
  },
  {
    id: "rumble", title: "RUMBLE · Monster Truck", category: "Technical Art", discipline: "Vehicle rigging · Unreal Engine 5",
    image: "portfolio/rumble-cover.webp?v=blender", alternate: "portfolio/rumble-controls.webp?v=blender",
    video: "portfolio/Truck_Portfolio.mp4", duration: "00:32",
    story: "I rigged the steering and suspension in Blender, then tested the truck on sand dunes in Unreal Engine 5. Watch how the wheels move on landing and how the tyres leave tracks and kick up dust."
  },
  caseStudy("camkit", "LP CamKit", "Keyframe camera moves in the browser", 8),
  {
    title: "Shoulder & Biceps Rig", category: "3D Production", order: 2, discipline: "Muscle animation · Unreal Engine",
    image: "portfolio/shoulder-biceps.webp", alternate: "portfolio/shoulder-controls.webp",
    video: "portfolio/shoulder-biceps.mp4", duration: "00:30",
    story: "I used FK controls in Unreal Engine to animate the shoulder and elbow. The first sequence shows the rig as the arm lifts and rotates. A close-up shows how the biceps changes shape as the elbow bends and straightens."
  },
  {
    title: "Unity VR Workshop", category: "Immersive", discipline: "Interaction design · Unity",
    image: "hands", alternate: "workshop", video: "videos/Unity_VR.mp4", duration: "01:11",
    story: "I worked on the Unity interactions for a virtual workbench. The first-person recording shows how users reach for tools, pick them up and handle them in VR."
  },
  caseStudy("lptoolkit", "LPToolkit", "Place labels once in Blender for web and Unity", 8),
  caseStudy("assetbridge", "CRP-AssetBridge", "Find 3D models by searching narration", 9),
  {
    title: "Modular Environment", category: "Technical Art", discipline: "Environment design · Modular kit",
    image: "portfolio/technical/module.webp", status: "In progress",
    story: "A sci-fi corridor built from repeatable wall, floor and ceiling sections. The pieces share the same dimensions at their edges, so the layout can change without rebuilding the whole corridor."
  },
  {
    title: "Auto Car Rig", category: "Technical Art", discipline: "Rigging · Blender to Unity",
    image: "portfolio/technical/rig.webp", status: "In progress",
    story: "I'm building a Blender tool to automate car rigging and prepare rigs for real-time animation in Unity. The diagram shows the wheel controls."
  },
  {
    title: "Anatomy Animation", category: "3D Production", order: 1, discipline: "Modeling · Character animation",
    image: "anatomy", alternate: "side", video: "videos/Anatomyanim.mp4", duration: "00:35",
    story: "I used a neutral background to keep the focus on posture and the way the torso and limbs move together."
  },
  {
    title: "IV Cannulation VR", category: "Immersive", discipline: "VR training · Unity",
    image: "iv-room", status: "In progress", credits: true,
    story: "A Blender render of the VR training room. The bed, IV stand and instrument trolley show the layout from the headset viewpoint."
  },
  {
    title: "Blender to Web IPR", category: "Technical Art", discipline: "Rendering · Pipeline tools",
    image: "portfolio/technical/ipr.webp", overlay: "portfolio/technical/viewport.svg", status: "In progress",
    story: "A browser preview window for a Blender camera animation pipeline. The aim is to review framing and camera motion on the web as the shot changes in Blender."
  },
  {
    title: "Product Modeling", category: "3D Production", order: 3, discipline: "Modeling · Product animation",
    image: "truck", alternate: "battery", video: "videos/Product-clean.mp4", duration: "00:13",
    story: "The shot moves from a complete vehicle to the layers inside its battery assembly, connecting a small component to the larger product."
  },
  {
    title: "Automobile Component", category: "3D Production", order: 4, discipline: "Technical visualization · Animation",
    image: "motor", alternate: "axle", video: "videos/AutomobileCAR.mp4", duration: "01:28",
    story: "An automotive breakdown that starts with the car and moves in to isolate its drive assembly. The camera follows the individual parts as they separate."
  },
  {
    title: "Concept Animation", category: "3D Production", order: 5, discipline: "Motion design · Materials",
    image: "switch-start", pair: "switch-end", video: "videos/ConceptANIM.mp4", duration: "00:03", portrait: true,
    story: "A quick product study that transitions from a simple cyan form to a textured finish in a single movement."
  },
  {
    title: "VFX Compositing", category: "VFX", discipline: "Compositing · Shot integration",
    image: "matte", alternate: "comp", video: "videos/Comp.mp4", duration: "00:32",
    story: "A desktop microphone composite. The shot brings the object into the filmed scene by matching its perspective, lighting and contact shadows."
  }
];
const showUnfinished = false;
const projects = projectCatalog.filter(p =>
  showUnfinished || !["In progress", "Coming soon"].includes(p.status)
);
const quickcomp = {
  title: "QuickCOMP", category: "Previsualization", discipline: "Composition · Sketch to 3D",
  video: "portfolio/quickcomp-blue.mp4", poster: "portfolio/quickcomp.webp",
  story: "I sketched the van and telescope in perspective, then blocked out the same shot in Blender to check the camera angle, scale and spacing."
};
const reel = {
  title: "Aman.k — Showreel", category: "Portfolio", video: "portfolio/aman-kumar-reel.mp4?v=motion40",
  poster: "portfolio/showreel.webp?v=motion40", story: "Muscle rigging, character and anatomy animation, Unity VR interactions, and product motion design. Music by James Gargette (PYNCHON)."
};
const playIcon = '<svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor" aria-hidden="true"><path d="M1 1 11 7 1 13Z"/></svg>';
const pauseIcon = '<svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor" aria-hidden="true"><path d="M1 1h3v12H1zm7 0h3v12H8z"/></svg>';
const viewer = $("#viewer");
const screenArea = $("#screen");
const variants = $("#variants");
let filtered = projects;
let sequence = [];
let active;

function button(label, action) {
  const element = document.createElement("button");
  element.type = "button";
  element.textContent = label;
  element.onclick = action;
  return element;
}
function select(group, chosen) {
  for (const b of group.children) b.setAttribute("aria-pressed", b === chosen);
}
function projectArtwork(p, loading = "eager") {
  const artwork = document.createElement("span");
  artwork.className = "thumb" + (p.pair ? " paired" : "");
  if (p.cover) {
    const cover = new Image();
    cover.loading = loading;
    cover.alt = "";
    cover.src = p.cover;
    artwork.append(cover);
    return artwork;
  }
  if (p.category === "Technical Art") artwork.classList.add("technical");
  for (const key of ["image", "pair", "overlay", "alternate"]) {
    if (!p[key]) continue;
    const img = document.createElement("img");
    img.className = key;
    img.loading = loading;
    img.alt = "";
    if (key === "alternate") img.fetchPriority = "low";
    img.src = poster(p[key]);
    artwork.append(img);
  }
  return artwork;
}
const tracks = [
  ["featured", "Featured"],
  ["technical-art", "Technical Art & Tools", "Technical Art"],
  ["immersive", "Immersive & XR", "Immersive"],
  ["3d-production", "3D Art & Animation", "3D Production"],
  ["vfx", "VFX", "VFX"],
  ["all", "All work"]
];
const featured = [
  projects.find(p => p.id === "lptoolkit"),
  projects.find(p => p.title === "Reactor Training VR"),
  projects.find(p => p.title === "Shoulder & Biceps Rig"),
  projects.find(p => p.id === "rumble")
];
const featuredCopy = [
  "I built a Blender tool to sync 3D labels and timing across the web and Unity.",
  "I worked on the reactor environment and brought the training sequence into Unity with the team.",
  "I animated the shoulder and elbow in Unreal Engine to show how the muscles move as the arm lifts and bends.",
  "I rigged the truck in Blender and tested its suspension in Unreal Engine 5."
];
const groups = new Map(tracks.map(([key, label, category]) => {
  const items = projects.filter(p => p.category === category);
  if (key === "3d-production") items.sort((a,b) => a.order - b.order);
  if (key === "technical-art") items.sort((a,b) => Number(b === featured[0]) - Number(a === featured[0]));
  return [key, items];
}));
groups.set("featured", featured);
groups.set("all", tracks.slice(1,-1).flatMap(([key]) => groups.get(key)));
$("#browse").firstChild.textContent = `View all ${groups.get("all").length} projects `;
let selectedKey;
function filterBy(key) {
  selectedKey = key;
  const chosen = $("#filters").querySelector('[data-key="' + key + '"]');
  select($("#filters"), chosen);
  filtered = groups.get(key);
  $("#gallery").dataset.category = key;
  $("#work-owner").hidden = key === "featured";
  $("#browse").hidden = key === "all";
  $("#gallery").replaceChildren(...filtered.map((p, index) => {
    const card = button("", () => openViewer(p, filtered));
    const loading = index < 3 ? "eager" : "lazy";
    card.className = "project";
    if (p.status === "In progress") card.classList.add("in-progress");
    card.setAttribute("aria-haspopup", "dialog");
    const demo = studies[p.id]?.demo;
    const meta = demo ? playIcon + demo.duration + " · PDF" : p.pdf ? "PDF · " + p.pages + " pages" : p.video ? playIcon + p.duration : p.status;
    const caption = key === "featured" ? featuredCopy[index] : p.summary || p.discipline;
    card.innerHTML = `<span class="project-meta">${p.pdf && key === "technical-art" ? "Case study" : p.category}<span>${meta}</span></span>
      <span class="title">${p.title}</span><span class="summary">${caption}</span>`;
    card.prepend(projectArtwork(p, loading));
    return card;
  }));
  $("#feedback").textContent = chosen.textContent + ", " + filtered.length + " projects";
}
function selectionURL(key) {
  const url = new URL(location.href);
  if (key === "featured") url.searchParams.delete("category");
  else url.searchParams.set("category", key);
  url.hash = "work";
  return url;
}
function choose(key) {
  filterBy(key);
  if (location.protocol !== "file:") history.replaceState(null, "", selectionURL(key));
  $("#work").scrollIntoView();
}
for (const [key,label] of tracks) {
  const item = button(label, () => choose(key));
  item.dataset.key = key;
  $("#filters").append(item);
}
function restoreSelection() {
  const key = new URLSearchParams(location.search).get("category");
  const next = groups.has(key) ? key : "featured";
  if (next !== selectedKey) filterBy(next);
}
restoreSelection();
window.addEventListener("popstate", restoreSelection);
$("#browse").onclick = () => {
  choose("all");
  $("#filters [data-key=all]").focus({preventScroll:true});
};
let releasePDF;
function clearMedia() {
  releasePDF?.();
  releasePDF = null;
  const video = screenArea.querySelector("video");
  if (video) {
    video.pause();
    video.removeAttribute("src");
    video.load();
  }
  screenArea.replaceChildren();
}
function displayMedia(p, url) {
  clearMedia();
  if (p.pdf) {
    releasePDF = showPDF(p);
    return;
  }
  if (!url) {
    const art = projectArtwork(p);
    art.setAttribute("role","img");
    art.setAttribute("aria-label",p.title + " " + p.status);
    screenArea.append(art);
    return;
  }
  const media = document.createElement("video");
  screenArea.append(media);
  media.controls = true;
  media.playsInline = true;
  if (p.portrait) media.className = "portrait";
  if (!p.portrait) media.poster = p.poster || poster(p.image);
  media.src = url;
  media.play().catch(() => {}); // Native controls remain available if autoplay is blocked.
}
function showPDF(project) {
  const scroller = document.createElement("div");
  scroller.className = "pdf-scroll";
  scroller.tabIndex = 0;
  scroller.setAttribute("role", "region");
  scroller.setAttribute("aria-label", project.title + " PDF");
  const demo = studies[project.id].demo;
  const intro = demo && createDemo(demo);
  if (intro) scroller.append(intro);
  screenArea.append(scroller);
  $("#pdf-file").href = project.pdf;
  const position = $("#pdf-position");
  const pages = Array.from({length: project.pages}, (_, i) => {
    const page = document.createElement("div");
    page.className = "pdf-page";
    page.textContent = "Loading page " + (i + 1) + "…";
    scroller.append(page);
    return page;
  });
  let zoom = 1;
  let loading, observer, disposed = false;
  function pageCenter() {
    return (scroller.scrollTop + scroller.clientHeight / 2 - (intro?.offsetHeight || 0)) / (pages[0].offsetHeight + 12);
  }
  function updatePosition() {
    const index = Math.max(0, Math.floor(pageCenter()));
    position.textContent = Math.min(index + 1, pages.length) + " / " + pages.length;
  }
  function resize(value, initial = false) {
    const center = pageCenter();
    const top = intro?.offsetHeight || 0;
    const zooming = value !== zoom;
    zoom = Math.min(3, Math.max(1, value));
    const width = Math.min(scroller.clientWidth - 16, (scroller.clientHeight - 24) * .8);
    scroller.style.setProperty("--page-width", Math.floor(width * zoom) + "px");
    if (initial) scroller.scrollTop = 0;
    else if (scroller.scrollTop >= top || zooming) {
      scroller.scrollTop = top + Math.max(0, center * (pages[0].offsetHeight + 12) - scroller.clientHeight / 2);
    }
    scroller.scrollLeft = (scroller.scrollWidth - scroller.clientWidth) / 2;
    $("#smaller").disabled = zoom === 1;
    $("#larger").disabled = zoom === 3;
    $("#fit").textContent = Math.round(zoom * 100) + "%";
    updatePosition();
  }
  $("#smaller").onclick = () => resize(zoom - .25);
  $("#larger").onclick = () => resize(zoom + .25);
  $("#fit").onclick = () => resize(1);
  scroller.onscroll = updatePosition;
  resize(1, true);
  const sizing = new ResizeObserver(() => resize(zoom));
  sizing.observe(scroller);
  async function render(doc, box) {
    const number = pages.indexOf(box) + 1;
    const page = await doc.getPage(number);
    if (disposed) return;
    const canvas = document.createElement("canvas");
    const viewport = page.getViewport({ scale: 2.4 });
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", project.title + ", page " + number);
    await page.render({canvas, viewport}).promise;
    if (disposed) return;
    box.replaceChildren(canvas);
    page.cleanup();
  }
  function fallback() {
    if (disposed) return;
    observer?.disconnect();
    sizing.disconnect();
    const frame = document.createElement("iframe");
    frame.title = project.title + " case study PDF";
    frame.src = project.pdf + "#pagemode=none&view=Fit";
    if (intro) {
      pages.forEach(page => page.remove());
      scroller.append(frame);
    } else screenArea.replaceChildren(frame);
  }
  async function load() {
    const pdfjs = await import("../showcase/pdfjs/pdf.min.mjs");
    if (disposed) return;
    pdfjs.GlobalWorkerOptions.workerSrc = new URL("showcase/pdfjs/pdf.worker.min.mjs", document.baseURI).href;
    loading = pdfjs.getDocument({url: project.pdf, isEvalSupported: false});
    const doc = await loading.promise;
    if (disposed) return;
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        render(doc, entry.target).catch(fallback);
      }
    }, {root: scroller, rootMargin: "300px 0px"});
    pages.forEach(page => observer.observe(page));
  }
  load().catch(fallback);
  return () => {
    disposed = true;
    sizing.disconnect();
    observer?.disconnect();
    loading?.destroy();
    $("#smaller").onclick = $("#larger").onclick = $("#fit").onclick = null;
  };
}
const toggleBrief = $("#toggle-brief");
function createDemo(demo) {
  const slot = document.createElement("div");
  slot.id = "case-demo";
  const play = button("", () => {
    const video = document.createElement("video");
    video.controls = true;
    video.playsInline = true;
    video.setAttribute("aria-label", demo.title + " workflow demo");
    video.poster = demo.poster;
    video.src = demo.src;
    slot.replaceChildren(video);
    video.focus({preventScroll:true});
    video.play().catch(() => {}); // Keep native controls available.
  });
  play.setAttribute("aria-label", "Play " + demo.title + " demo, " + demo.duration);
  const img = new Image();
  img.alt = "";
  img.src = demo.poster;
  const caption = document.createElement("span");
  caption.innerHTML = playIcon + " Play demo <time>" + demo.duration + "</time>";
  play.append(img, caption);
  slot.append(play);
  return slot;
}
function expandBrief(open) {
  toggleBrief.setAttribute("aria-expanded", String(open));
  toggleBrief.lastElementChild.textContent = open ? "−" : "+";
}
toggleBrief.onclick = () => expandBrief(toggleBrief.getAttribute("aria-expanded") !== "true");
function openViewer(p, group) {
  active = p;
  sequence = group;
  viewer.classList.toggle("pdf-view", Boolean(p.pdf));
  viewer.setAttribute("aria-labelledby", p.pdf ? "kind" : "project-title");
  $("#kind").textContent = p.pdf ? p.title : [p.category, p.status].filter(Boolean).join(" · ");
  $("#project-title").textContent = p.title;
  $("#story").textContent = p.story || "";
  const brief = $("#brief");
  brief.hidden = !p.pdf;
  if (p.pdf) {
    const study = studies[p.id];
    expandBrief(false);
    $("#breakdown").innerHTML = `<small>${study.skills}</small><h3>Challenge</h3><p>${study.challenge}</p>
      <h3>My contribution</h3><p>${study.work}</p><h3>Result</h3><p>${study.result}</p>`;
    brief.scrollTop = 0;
  }
  $("#contribution").textContent = p.discipline || "";
  $("#contribution").hidden = !p.discipline;
  $("#asset-credits").hidden = !p.credits;
  $(".pager").hidden = sequence.length < 2;
  variants.replaceChildren();
  for (const [name, url] of Object.entries(p.stages || {})) {
    const tab = button(name, () => {
      select(variants, tab);
      displayMedia(p, url);
    });
    tab.setAttribute("aria-pressed", url === p.video);
    variants.append(tab);
  }
  if (!viewer.open) viewer.showModal();
  syncCover();
  displayMedia(p, p.video);
  viewer.scrollTop = 0;
}
function step(delta) {
  const index = (sequence.indexOf(active) + delta + sequence.length) % sequence.length;
  openViewer(sequence[index], sequence);
}
$("#prev").onclick = () => step(-1);
$("#next").onclick = () => step(1);
$("#close").onclick = () => viewer.close();
$(".reel").onclick = () => openViewer(reel, [reel]);
$("#quickcomp-link").onclick = () => openViewer(quickcomp, [quickcomp]);
viewer.onclick = event => { if (event.target === viewer) viewer.close(); };
viewer.onclose = () => { clearMedia(); syncCover(); };
viewer.onkeydown = event => {
  if (active.pdf || event.target.tagName === "VIDEO" || event.altKey || event.metaKey || event.ctrlKey) return;
  if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  const delta = event.key === "ArrowLeft" ? -1 : 1;
  if (sequence.length > 1) step(delta);
  event.preventDefault();
};

const cover = $("#cover");
const motion = $("#motion");
let inView = false;
let animate = !matchMedia("(prefers-reduced-motion: reduce)").matches && !navigator.connection?.saveData;
function updateControl() {
  motion.innerHTML = cover.paused ? playIcon : pauseIcon;
  motion.setAttribute("aria-label", (cover.paused ? "Play" : "Pause") + " background video");
}
function syncCover() {
  if (animate && inView && !viewer.open && !document.hidden) {
    if (!cover.src) cover.src = quickcomp.video;
    cover.play().catch(updateControl);
  } else cover.pause();
}
cover.onplay = cover.onpause = updateControl;
motion.onclick = () => { animate = cover.paused; syncCover(); };
document.addEventListener("visibilitychange", syncCover);
updateControl();
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting;
  syncCover();
}).observe(cover);
