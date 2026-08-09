const music = document.getElementById("music");

const musicButton = document.querySelector(".music-btn");


function toggleMusic() {

  if (music.paused) {

    music.play();

    musicButton.innerHTML = "⏸ Pause Our Song";

  } else {

    music.pause();

    musicButton.innerHTML = "🎵 Play Our Song";

  }

}


/* OPEN SURPRISE */

function openSurprise() {

  document
    .querySelector(".section")
    .scrollIntoView({
      behavior: "smooth"
    });

  if (music.paused) {

    music.play().catch(() => {});

    musicButton.innerHTML = "⏸ Pause Our Song";

  }

}


/* SCROLL ANIMATION */

const observer =
  new IntersectionObserver(
    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target
            .classList
            .add("visible");

        }

      });

    },
    {
      threshold: .12
    }
  );


document
  .querySelectorAll(".reveal")
  .forEach(element => {

    observer.observe(element);

  });


/* FLOATING HEARTS */

function createHeart() {

  const heart =
    document.createElement("div");

  heart.className =
    "floating-heart";

  const hearts = [
    "❤️",
    "💕",
    "💗",
    "💖",
    "✨",
    "♡"
  ];

  heart.innerHTML =
    hearts[
      Math.floor(
        Math.random() * hearts.length
      )
    ];

  heart.style.left =
    Math.random() * 100 + "vw";

  heart.style.fontSize =
    12 + Math.random() * 20 + "px";

  heart.style.animationDuration =
    5 + Math.random() * 5 + "s";

  document
    .getElementById("hearts")
    .appendChild(heart);


  setTimeout(() => {

    heart.remove();

  }, 10000);

}


setInterval(
  createHeart,
  800
);
