// script.js

// 1. Welcome message in console
console.log("Welcome to Annapaneni Akshaya Bharathi's Portfolio!");

// 2. Alert on page load
window.onload = function() {
  alert("Welcome to my portfolio website!");
};

// 3. Add hover effect to projects using JS (optional, better with CSS)
const projects = document.querySelectorAll(".project");

projects.forEach(project => {
  project.addEventListener("mouseenter", () => {
    project.style.boxShadow = "0 4px 12px rgba(0,0,0,0.3)";
    project.style.transform = "scale(1.05)";
    project.style.transition = "transform 0.3s, box-shadow 0.3s";
  });
  project.addEventListener("mouseleave", () => {
    project.style.boxShadow = "0 2px 6px rgba(0,0,0,0.1)";
    project.style.transform = "scale(1)";
  });
});
