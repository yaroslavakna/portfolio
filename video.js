
/* ==============================
   VIDEO EDITING PROJECTS
============================== */

const videoProjects = [

    {
        title: "Promotional Video",
        description: "Commercial & Advertising",
        thumbnail: "images/thumbnails/promo.jpg",
        video: "videos/promo.mp4"
    },

    {
        title: "Social Media Content",
        description: "Short-form Video",
        thumbnail: "images/thumbnails/social.jpg",
        video: "videos/social.mp4"
    },

    {
        title: "Travel Video",
        description: "Travel & Cinematic Editing",
        thumbnail: "images/thumbnails/travel.jpg",
        video: "videos/travel.mp4"
    },

    {
        title: "YouTube Video",
        description: "YouTube Editing",
        thumbnail: "images/thumbnails/youtube.jpg",
        video: "videos/youtube.mp4"
    }

];


/* ==============================
   RENDER VIDEO PROJECTS
============================== */

function renderVideoProjects() {

    const grid = document.getElementById("works-grid");

    if (!grid) return;

    videoProjects.forEach(project => {

        const card = document.createElement("article");

        card.className = "project-card";
        card.dataset.category = "video";

        card.innerHTML = `
            <video
                controls
                preload="none"
                poster="${project.thumbnail}"
            >
                <source src="${project.video}" type="video/mp4">
                Your browser does not support video playback.
            </video>

            <div class="project-info">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
            </div>
        `;

        grid.appendChild(card);

    });

}

