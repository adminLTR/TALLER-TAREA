let count = 0;

const counterElement = document.getElementById("counter");
const clickBtn = document.getElementById("clickBtn");
const resetBtn = document.getElementById("resetBtn");

clickBtn.addEventListener("click", () => {
  count++;
  counterElement.textContent = count;
});

resetBtn.addEventListener("click", () => {
  count = 0;
  counterElement.textContent = count;
});
