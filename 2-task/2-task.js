const form = document.querySelector("form"),
  operationList = document.querySelector("tbody"),
  totalHistoriy = document.querySelector(".total-history"),
  info = document.querySelector(".info"),
  input = document.querySelector("#amount");
// sichqonchani scroll qilganda qiymat o'zgarishini oldini oladi
input.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
  },
  { passive: false },
);
// default functions
const now = new Date(),
  year = now.getFullYear(),
  month = now.getMonth(),
  days = now.getDay(),
  hours = now.getHours(),
  minutes = now.getMinutes();
function getDate() {
  return `${days}.${month}.${year}`;
}
function getTime() {
  if (hours < 10) {
    return `0${hours}:${minutes}`;
  } else {
    return `${hours}:${minutes}`;
  }
}
// task amallari
let inputPrice = 0;
let base = [];
let total = 0;
// data base
const db = [];
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const formData = new FormData(form);
  const obj = {
    date: getDate(),
    time: getTime(),
    description: formData.get("description"),
    amount: formData.get("amount"),
  };
  db.push(obj);
  console.log(db);

  // set item
  if (total >= 0) {
    info.classList.add("hide");
  } else {
    info.classList.remove("hide");
  }
  db.forEach((item) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <th>${item.date}</th>
      <th>${item.time}</th>
      <th>${item.description}</th>
      <th>${item.amount} UZS</th>
      <th class="green">kirim</th>
      <th class="delete-btn">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash3-fill" viewBox="0 0 16 16">
          <path d="M11 1.5v1h3.5a.5.5 0 0 1 0 1h-.538l-.853 10.66A2 2 0 0 1 11.115 16h-6.23a2 2 0 0 1-1.994-1.84L2.038 3.5H1.5a.5.5 0 0 1 0-1H5v-1A1.5 1.5 0 0 1 6.5 0h3A1.5 1.5 0 0 1 11 1.5m-5 0v1h4v-1a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5M4.5 5.029l.5 8.5a.5.5 0 1 0 .998-.06l-.5-8.5a.5.5 0 1 0-.998.06m6.53-.528a.5.5 0 0 0-.528.47l-.5 8.5a.5.5 0 0 0 .998.058l.5-8.5a.5.5 0 0 0-.47-.528M8 4.5a.5.5 0 0 0-.5.5v8.5a.5.5 0 0 0 1 0V5a.5.5 0 0 0-.5-.5"/>
        </svg>
      </th>
    `;
    operationList.append(tr);
  });
  // CALCULATE ALL TRANSACTIONS
  inputPrice = Number(formData.get("amount"));
  base.push(inputPrice);
  total = base.reduce((prev, curr) => prev + curr);
  totalHistoriy.textContent = `${total}`;
  form.reset();
});
