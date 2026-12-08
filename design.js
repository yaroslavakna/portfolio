
/* ==============================
   GRAPHIC DESIGN PROJECTS
============================== */

const designProjects = [

    {
        title: "Creative Poster",
        description: "Poster Design",
        image: "images/design/poster.jpg"
    },

    {
        title: "Brand Identity",
        description: "Branding & Visual Identity",
        image: "images/design/branding.jpg"
    },

    {
        title: "Social Media Design",
        description: "Social Media Graphics",
        image: "images/design/social-media.jpg"
    },

    {
        title: "Advertising Design",
        description: "Advertising & Marketing",
        image: "images/design/advertising.jpg"
    }

];


/* ==============================
   RENDER DESIGN PROJECTS
============================== */

function renderDesignProjects() {

    const grid = document.getElementById("works-grid");

    if (!grid) return;

    designProjects.forEach(project => {

        const card = document.createElement("article");

        card.className = "project-card";
        card.dataset.category = "design";

        card.innerHTML = `
            <img
                src="${project.image}"
                alt="${project.title}"
                loading="lazy"
            >

            <div class="project-info">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
            </div>
        `;

        grid.appendChild(card);

    });

}

