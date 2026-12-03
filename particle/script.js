/* 雪を降らせる --------------------------------------------- */
const containerSnow = document.querySelector("#particle-container");

const createParticle = () => {
  const particle = document.createElement("div");
  particle.classList.add("particle");

  // ランダムな位置を設定
  particle.style.left = `${Math.random() * 100}vw`;
  particle.style.top = `${Math.random() * 100}vh`;

  containerSnow.appendChild(particle);

  // 一定時間後に削除
  setTimeout(() => {
    particle.remove();
  }, 5000);
};

setInterval(createParticle, 200);

/* キラキラを散りばめる --------------------------------------------- */
const containerStar = document.querySelector("#star-container");

const showRandomSVG = () => {
  const svgNS = "http://www.w3.org/2000/svg";

  const svgEl = document.createElementNS(svgNS, "svg");

  svgEl.setAttribute("viewBox", "0 0 40 40");
  svgEl.setAttribute("width", "40");
  svgEl.setAttribute("height", "40");

  const path = document.createElementNS(svgNS, "path");
  path.setAttribute(
    "d",
    "M40,20c-13.33,3.68-16.32,6.67-20,20-3.68-13.33-6.67-16.32-20-20C13.33,16.32,16.32,13.33,20,0c3.68,13.33,6.67,16.32,20,20Z",
  );
  svgEl.appendChild(path);

  const maxX = containerStar.clientWidth - 40;
  const maxY = containerStar.clientHeight - 40;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  svgEl.style.left = x + "px";
  svgEl.style.top = y + "px";

  const midScale = (0.5 + Math.random() * 0.7).toFixed(2);

  svgEl.style.setProperty("--mid-scale", midScale);

  svgEl.classList.add("svg-element");

  containerStar.appendChild(svgEl);

  svgEl.addEventListener("animationend", () => {
    containerStar.removeChild(svgEl);
  });
};

setInterval(showRandomSVG, 500);
