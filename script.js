const monthEl = document.getElementById("month");
const dayNameEl = document.getElementById("day-name");
const dayNumEl= document.getElementById("day-number");
const yearEl = document.getElementById("year");

const date = new Date();
const Month = date.getMonth();


monthEl.innerText = date.toLocaleString("en",{ month: "long"});
dayNameEl.innerText = date.toLocaleString("en", {weekday : "long"});

dayNumEl.innerText = date.getDate();
yearEl.innerText = date.getFullYear();

