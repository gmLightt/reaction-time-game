const startGame = document.getElementById('start-btn');
const mainMenu = document.getElementById('main-menu');
const readyMenu = document.getElementById('ready-menu');
const gameMenu = document.getElementById('game-menu');
const countdown = document.getElementById('countdown')
const tryAgainDiv = document.getElementById('try-again-div');
const coolBtn = document.getElementById('cool-btn');
let count = 2;


startGame.addEventListener("click", function () {
  mainMenu.classList.add("hidden");
  readyMenu.classList.remove("hidden");
  document.body.style.backgroundColor = '#FFBF00';

  const timer = setInterval(() => {
    countdown.textContent = count;
    count--;

    if (count < 0) {
      clearInterval(timer);
      begin();
    } 
  }, 1000);
});

coolBtn.addEventListener("click", function () {
  window.location.reload();
})

function begin() {
  document.body.style.backgroundColor = 'red';
  readyMenu.classList.add('hidden');
  gameMenu.classList.remove('hidden');


  let wait = Math.floor(Math.random() * (10 - 3 + 1)) + 3;
  const waitCountdown = setInterval(() => {
    wait--;

    if (wait <= 0) {
    document.body.style.backgroundColor = 'green';
    clearInterval(waitCountdown);
    startReactionTimer();
    };
  }, 1000);

  function handleClick() {
    if (wait > 0) {

      // if (document.querySelector('.early-p')) return;
      // if (document.querySelector('.tryAgain-btn')) return;
      

      const container = document.getElementById('too-early');
      const p = document.createElement("p");
      p.textContent = "Too early!";
      p.classList.add('early-p');
      container.appendChild(p);
      const tryAgain = document.createElement("button");
      tryAgain.textContent = "Try again"
      tryAgain.classList.add('tryAgain-btn');
      container.appendChild(tryAgain);

      tryAgain.addEventListener("click", function() {
        // mainMenu.classList.remove('hidden');
        // startGame.classList.remove('hidden');
        // p.classList.add('hidden');
        // tryAgain.classList.add('hidden');
        // document.body.style.backgroundColor = "white";
        window.location.reload(); 
      })

      clearInterval(waitCountdown);
      document.removeEventListener("click", handleClick);
    } else {
      const reactionTime = performance.now() - startTime;

      console.log(`Stopped! Final time: ${reactionTime.toFixed(0)}ms`);
      alert(`Your time: ${reactionTime.toFixed(0)}ms`);

      document.removeEventListener("click", handleClick);
    }
  }
  document.addEventListener("click", handleClick);
}

function startReactionTimer() {
    const startTime = performance.now();

    function handleScreenClick() {
        const reactionTime = performance.now() - startTime;

        window.removeEventListener('click', handleScreenClick);

        console.log(`Stopped! Final time: ${reactionTime.toFixed(2)}ms`);
        alert(`Your time: ${reactionTime.toFixed(2)}ms`);
        coolBtn.classList.remove('hidden');
    }

    // Wait until the current click event has finished
    setTimeout(() => {
        window.addEventListener('click', handleScreenClick);
    }, 0);
}

tryAgainDiv.classList.add('hidden');
coolBtn.classList.add('hidden');
