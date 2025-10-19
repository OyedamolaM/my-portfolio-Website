// Responsive menu toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Dynamic projects
const projects = [
  {
    title: "Portfolio Website",
    description: "A sleek personal portfolio built with HTML, CSS & JS.",
    image: "assets/images/project1.jpg",
    link: "#",
  },
  {
    title: "E-commerce App",
    description: "A mock e-commerce store UI design.",
    image: "assets/images/project2.jpg",
    link: "#",
  },
];

const projectGrid = document.getElementById("project-grid");

projects.forEach((p) => {
  const div = document.createElement("div");
  div.classList.add("project-card");
  div.innerHTML = `
    <img src="${p.image}" alt="${p.title}" />
    <h3>${p.title}</h3>
    <p>${p.description}</p>
    <a href="${p.link}" class="btn">View Project</a>
  `;
  projectGrid.appendChild(div);
});
