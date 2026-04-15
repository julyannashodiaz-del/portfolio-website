const projects = [
  { name: "Portfolio Website", tech: "HTML, CSS, JS" },
  { name: "Login System", tech: "JavaScript" }
];

let container = document.getElementById("projects");

projects.forEach(p => {
  let div = document.createElement("div");
  div.innerHTML = `<h3>${p.name}</h3><p>${p.tech}</p>`;
  container.appendChild(div);
});