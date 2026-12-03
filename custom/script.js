const container = document.querySelector(".scroll-container");
const images = document.querySelectorAll(".fade-img");

window.addEventListener("scroll", () => {
  const rect = container.getBoundingClientRect();
  const scrollProgress = -rect.top / (rect.height - window.innerHeight);

  const index = Math.min(
    images.length - 1,
    Math.max(0, Math.floor(scrollProgress * images.length)),
  );

  images.forEach((img, i) => {
    img.classList.toggle("active", i === index);
  });
});
