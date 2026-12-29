// O'zingizning username'laringizni yozing
const TELEGRAM = "https://t.me/N_2984";
const INSTAGRAM = "https://ig.me/m/ahmedov.provides";

const services = [
  {
    title: "Dasturiy mahsulot",
    tag: "Dasturlash",
    image: "dasturlash",
    price: null,
    text: "Sayt, Ilova va kichik admin tizimlarini ishlab bera olaman bu sohada meni 2 yillik tajribam bor.",
  },
  {
    title: "Individual loyiha",
    tag: "Loyiha",
    image: "loyiha",
    price: "400 000",
    text: "Menda bir idea bor IT boyicha desangiz shuni ideadan reallikga olib chiqa olaman. Yani proekt qilib mukkamal darajadagi web ilovalarni ishlab berishim mumkin",
  },
  {
    title: "Slayd ishlash",
    tag: "PowerPoint",
    image: "slayd",
    price: "15 000",
    text: "10 betlidan tortib 15-20 hatto 25 betlik qilib ham o'qishingiz uchun tez va AI da qilinmagan slayd ishlab bera olaman.",
  },
  {
    title: "Mustaqil ish va referat",
    tag: "Word",
    image: "referat",
    price: "20 000",
    text: "Sessiya yaqinmi yoki Hemis yopilib qolmoqchi bolsa tez va sifat bilan mayda chuydasiga e'tibor qilgan holda worda xohlagan turdagi hujjatni qila olaman.",
  },
];

const cards = document.querySelector("#cards");
const template = document.querySelector("#cardTemplate");

for (const service of services) {
  const node = template.content.cloneNode(true);
  node.querySelector("h2").textContent = service.title;
  node.querySelector(".service-tag").textContent = service.tag;
  node.querySelector(".service-text").textContent = service.text;
  node.querySelector(".price").textContent = service.price
    ? `${service.price} so‘mdan`
    : "Narxi mahsulot turiga qarab belgilanadi";
  node.querySelector("img").src = `./img/${service.image}.png`;
  node.querySelector(".telegram").href = TELEGRAM;
  node.querySelector(".instagram").href = INSTAGRAM;
  cards.append(node);
}

function setOpen(card, open) {
  card.classList.toggle("is-open", open);
  card.querySelector(".contacts").hidden = !open;
  const button = card.querySelector(".more-btn");
  button.textContent = open ? "Yopish" : "Batafsil";
  button.setAttribute("aria-expanded", open);
}

const closeAll = (except) =>
  document.querySelectorAll(".service.is-open").forEach((card) => {
    if (card !== except) setOpen(card, false);
  });

document.addEventListener("click", (event) => {
  const card = event.target.closest(".service");
  closeAll(card);
  if (event.target.closest(".more-btn"))
    setOpen(card, !card.classList.contains("is-open"));
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeAll();
});

// Qidiruv va filtr
const form = document.querySelector(".search-form");
const search = document.querySelector(".search-input");
const category = document.querySelector("#category");

function filterCards() {
  const query = search.value.trim().toLowerCase();
  let found = 0;
  services.forEach((service, i) => {
    const match =
      service.title.toLowerCase().includes(query) &&
      (!category.value || service.tag === category.value);
    cards.children[i].hidden = !match;
    if (match) found++;
  });
  document.querySelector("#empty").hidden = found > 0;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  filterCards();
});
search.addEventListener("input", filterCards);
category.addEventListener("change", filterCards);

// Tungi rejim
const root = document.documentElement;
let theme = "light";
try {
  theme = localStorage.getItem("theme") || theme;
} catch {}
root.dataset.bsTheme = theme;

document.querySelector("#modeBtn").addEventListener("click", () => {
  const next = root.dataset.bsTheme === "dark" ? "light" : "dark";
  root.dataset.bsTheme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {}
});
