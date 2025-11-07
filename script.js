let money = 0;
let moneygain = 1;
let duration = 10000; // must be let so we can modify it

window.addEventListener("load", () => {
  const progressBar = document.getElementById("progress-bar");
  const moneyDisplay = document.getElementById("money-display");
  const chachingSound = document.getElementById("chaching-sound");
  const shopBtn = document.getElementById("shop-btn");
  const backBtn = document.getElementById("back-btn");
  const gameUI = document.getElementById("game-ui");
  const shopMenu = document.getElementById("shop-menu");

  const upgradeBtn = document.getElementById("upgrade-btn");
  const upgradeInfo = document.getElementById("upgrade-info");
  let upgrade1Cost = 2;

  const upgradeBtn2 = document.getElementById("upgrade-btn2");
  const upgradeInfo2 = document.getElementById("upgrade-info2");
  let upgrade2Cost = 2;

  upgradeBtn.addEventListener("click", () => {
    if (money >= upgrade1Cost) {
      money -= upgrade1Cost;
      moneygain += 1;
      upgrade1Cost = Math.floor(upgrade1Cost * 1.2) + 1;
      upgradeInfo.textContent = `Cost: $${upgrade1Cost}`;
      moneyDisplay.textContent = `$${money}`;
    }
  });

  upgradeBtn2.addEventListener("click", () => {
    if (money >= upgrade2Cost && duration > 2000) {
      money -= upgrade2Cost;
      duration -= 1000;
      upgrade2Cost = Math.floor(upgrade2Cost * 1.2) + 1;
      upgradeInfo2.textContent = `Cost: $${upgrade2Cost}`;
      moneyDisplay.textContent = `$${money}`;
    }
  });

  function startProgressLoop() {
    let width = 0;
    progressBar.style.width = "0%";

    const interval = 100;
    const increment = (interval / duration) * 100;

    const timer = setInterval(() => {
      width += increment;
      if (width >= 100) {
        money += moneygain;
        moneyDisplay.textContent = `$${money}`;
        chachingSound.currentTime = 0;
        chachingSound.play();
        clearInterval(timer);
        startProgressLoop();
      }
      progressBar.style.width = `${Math.min(width, 100)}%`;
    }, interval);
  }

  shopBtn.addEventListener("click", () => {
    gameUI.style.display = "none";
    shopMenu.style.display = "block";
  });

  backBtn.addEventListener("click", () => {
    shopMenu.style.display = "none";
    gameUI.style.display = "block";
  });

  startProgressLoop();
});