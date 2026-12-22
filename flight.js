const scenes = [...document.querySelectorAll("[data-scene]")];
const photos = [...document.querySelectorAll(".scenery img")];
const route = document.getElementById("route");
let current = 0;
let scheduled = false;
function update() {
  scheduled = false;
  const active = scenes.filter(el => el.getBoundingClientRect().top <= innerHeight * .58).pop() || scenes[0];
  const index = Number(active.dataset.scene);
  if (index !== current) {
    photos[current].classList.remove("active");
    photos[index].classList.add("active");
    current = index;
  }
  route.style.width = Math.min(100, 100 * scrollY / Math.max(1, document.documentElement.scrollHeight-innerHeight)) + "%";
}
function schedule() {
  if (!scheduled) requestAnimationFrame(update);
  scheduled = true;
}
addEventListener("scroll", schedule, {passive:true});
addEventListener("resize", schedule);
addEventListener("pageshow", schedule);
new ResizeObserver(schedule).observe(document.body);
update();
