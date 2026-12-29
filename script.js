const projects = [
  {
    title: "Rust'd Browser",
    subtitle: "The better browser",
    description: "A fast Windows web browser written in Rust with WebView2, custom CSS web mods, Chrome Web Store extension support, built-in tools, and local profile sharing [0.1.1].",
    category: "apps",
    tags: ["Rust", "WebView2", "Windows 64-bit"],
    liveUrl: "https://github.io",
    liveLabel: "Website & Download",
    repoUrl: "https://github.com/Sputed/rusted-browser"
  },
  {
    title: "Water, in motion",
    subtitle: "Water physics",
    description: "Interactive browser-based fluid physics playground and educational guide featuring a 3D wave tank, Lattice Boltzmann, Stable Fluids, and MLS-MPM solvers [0.1.2].",
    category: "web",
    tags: ["HTML5", "Fluid Physics", "3D Simulation"],
    liveUrl: "https://github.com",
    liveLabel: "View HTML File",
    repoUrl: "https://github.com/Sputed/Water-in-motion"
  },
  {
    title: "NothingUI",
    subtitle: "The nothing phone on Windows",
    description: "Monochrome black-and-white dot-matrix UI pack for Windows 10/11 featuring 4K dot-sphere wallpapers, Rainmeter clock/stat widgets, and PowerShell setup scripts [0.1.3].",
    category: "apps",
    tags: ["Windows 10/11", "PowerShell", "Rainmeter"],
    liveUrl: "#",
    liveLabel: "",
    repoUrl: "https://github.com/Sputed/NothingUI"
  }
];

const grid = document.getElementById("project-grid");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderProjects(filter = "all") {
  grid.innerHTML = "";
  const filtered = filter === "all"
    ? projects
    : projects.filter(p => p.category === filter);

  filtered.forEach(project => {
    const card = document.createElement("article");
    card.className = "card";

    const tagsHtml = project.tags.map(t => `<span class="tag">${t}</span>`).join("");
    const liveLinkHtml = project.liveUrl !== "#"
      ? `<a href="${project.liveUrl}" target="_blank" rel="noopener">${project.liveLabel} &rarr;</a>`
      : "";

    card.innerHTML = `
      <div>
        <span class="card-subtitle">${project.subtitle}</span>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="tags">${tagsHtml}</div>
      </div>
      <div class="card-links">
        ${liveLinkHtml}
        <a href="${project.repoUrl}" target="_blank" rel="noopener">GitHub Repo</a>
      </div>
    `;
    grid.appendChild(card);
  });
}

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
renderProjects();
