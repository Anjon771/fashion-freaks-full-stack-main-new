// All the movement on the page. Everything still works with animations turned off.
{
  const $ = (id) => document.getElementById(id);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = $("hero"), top = document.querySelector(".top"), make = $("make");
  const clamp = (n) => Math.min(1, Math.max(0, n)), part = (p, a, b) => clamp((p - a) / (b - a));

  // Things that rise into view
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { threshold: 0.15 });
  const watch = () => document.querySelectorAll(".rise,.item,.word").forEach((el) => {
    if (el.classList.contains("item")) el.style.setProperty("--n", [...el.parentNode.children].indexOf(el) % 3);
    seen.observe(el);
  });
  document.addEventListener("listed", watch); watch();

  const steps = [...document.querySelectorAll("#steps li")]; let step = -1;
  // A guest comes in with the same shirt, so now it is a band
  function scene(p) {
    const o = part(p, 0.2, 0.28), w = part(p, 0.3, 0.46), b = part(p, 0.74, 0.84), walk = w > 0 && w < 1; $("dr").setAttribute("d", `M442 202L${548 - o * 84} ${202 + o * 26}V${512 + o * 20}L442 512Z`);
    const hop = b >= 1 ? Math.abs(Math.sin(p * 90)) * 14 : 0; $("p1").setAttribute("transform", `translate(${190 + Math.sin(p * 40) * (p < 0.2 ? 8 : 0)} ${536 - b * 34 - hop}) scale(${p < 0.5 ? 1 : 0.98})`); $("p2").setAttribute("transform", `translate(${495 - w * 85} ${510 + w * 26 - b * 34 - (walk ? Math.abs(Math.sin(p * 80)) * 8 : hop)}) scale(${0.78 + w * 0.2})`); $("p2").style.opacity = o > 0.1 ? 1 : 0;
    const up = p < 0.2 ? Math.sin(p * 60) * 24 + 30 : 0; $("a1").setAttribute("transform", `rotate(${b * -30 + up} -54 -212)`); $("a2").setAttribute("transform", `rotate(${b * 40 - up} 54 -212)`); $("b1").setAttribute("transform", `rotate(${b * 20 * Math.sin(p * 120)} -54 -212)`); $("b2").setAttribute("transform", `rotate(${b * -20 * Math.sin(p * 120)} 54 -212)`);
    $("gi").style.opacity = $("ma").style.opacity = b; $("sp").style.opacity = b * 0.75; $("st").setAttribute("transform", `translate(0 ${(1 - b) * 100})`); $("nt").style.opacity = b >= 1 ? 1 : 0; $("nt").setAttribute("transform", `translate(0 ${Math.sin(p * 90) * 10})`); $("em").setAttribute("transform", "translate(300 176)"); $("em").style.opacity = p > 0.5 && p < 0.73 ? 1 : 0;
    const look = p > 0.26 && p < 0.46 ? 24 : p > 0.5 ? 4 : 0; [0, 1, 2, 3, 4].forEach((i) => { $("g" + i).setAttribute("transform", `translate(${p > 0.5 && p < 0.74 ? Math.sin(p * 60 + i) * 14 : look} 0)`); $("g" + i).style.opacity = p > 0.25 ? 1 : 0; });
  }
  const AT = [0, 0.24, 0.5, 0.76]; // where each step starts, from 0 to 1
  function play(p) {
    scene(p);
    const n = AT.filter((a) => p >= a).length - 1;
    if (n !== step) { step = n; steps.forEach((s, i) => s.classList.toggle("on", i === n)); make.dataset.step = n; }
  }
  function scrolled() {
    if (!still) hero.style.setProperty("--p", clamp(scrollY / (hero.offsetHeight - innerHeight > 9 ? hero.offsetHeight - innerHeight : innerHeight)).toFixed(3));
    top.classList.toggle("solid", scrollY > hero.offsetHeight - 80);
    const r = make.getBoundingClientRect(); play(clamp(-r.top / (r.height - innerHeight)));
  }
  addEventListener("scroll", scrolled, { passive: true }); addEventListener("resize", scrolled); scrolled();

  // Small things follow the pointer a little
  if (!still) hero.addEventListener("pointermove", (e) => {
    hero.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
    hero.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
  });

  // The product flies to the order
  document.addEventListener("added", ({ detail: img }) => {
    const open = $("open");
    open.classList.remove("bump"); void open.offsetWidth; open.classList.add("bump");
    if (still || !img) return;
    const a = img.getBoundingClientRect(), b = open.getBoundingClientRect(), f = img.cloneNode();
    f.className = "fly"; f.removeAttribute("loading");
    f.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
    document.body.append(f);
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
    f.animate([{ transform: "none" }, { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 120}px) rotate(180deg) scale(.7)`, offset: 0.5 }, { transform: `translate(${dx}px,${dy}px) rotate(360deg) scale(.1)`, opacity: 0.4 }], { duration: 750, easing: "ease-in-out" }).onfinish = () => f.remove();
  });
}
