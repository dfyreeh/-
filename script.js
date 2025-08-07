let rolls = 0;
let total = 0;

function rollDice() {
  const dice1 = Math.floor(Math.random() * 6) + 1;
  const dice2 = Math.floor(Math.random() * 6) + 1;

  const img1 = document.getElementById("dice1");
  const img2 = document.getElementById("dice2");

  img1.classList.add("animate");
  img2.classList.add("animate");

  setTimeout(() => {
    img1.src = `images/dice${dice1}.png`;
    img2.src = `images/dice${dice2}.png`;

    img1.classList.remove("animate");
    img2.classList.remove("animate");

    const sum = dice1 + dice2;
    total += sum;
    rolls++;

    document.getElementById("sum").textContent = total;
    document.getElementById("rolls").textContent = rolls;
  }, 500);
}
