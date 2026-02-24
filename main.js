// Your job: wire up the buttons and make the counter work
// You have access to these elements:
const countEl = document.getElementById("count");
const btnDec = document.getElementById("btn-dec");
const btnReset = document.getElementById("btn-reset");
const btnInc = document.getElementById("btn-inc");

let count = 0;
btnDec.disabled = false;

// TODO: implement this function
function updateUI() {
  countEl.textContent = count;
  if (count > 0) {
    countEl.style.color = "green";
  } else if (count < 0) {
    countEl.style.color = "red";
  } else {
    countEl.style.color = "white";
  }

  btnDec.disabled = count === 0;
}

btnInc.addEventListener("click", () => {
  count++;
  countEl.textContent = count;
  updateUI();
});

btnDec.addEventListener("click", () => {
  count--;
  countEl.textContent = count;
  updateUI();
});
btnReset.onclick = () => {
  count = 0;
  countEl.textContent = count;
  updateUI();
  //   // 1. Update countEl text to show current count
  //   // 2. Change countEl color: green if positive, red if negative, white if zero
  //   // 3. Disable btnDec when count is 0
};

// TODO: add click event listeners to all 3 buttons

updateUI();
