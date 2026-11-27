$(document).ready(function () {

    $('#menu').click(function () {
        $(this).toggleClass('fa-times');
        $('.navbar').toggleClass('nav-toggle');
    });

    $(window).on('scroll load', function () {
        $('#menu').removeClass('fa-times');
        $('.navbar').removeClass('nav-toggle');

        if (window.scrollY > 60) {
            document.querySelector('#scroll-top').classList.add('active');
        } else {
            document.querySelector('#scroll-top').classList.remove('active');
        }

        // scroll spy
        $('section').each(function () {
            let height = $(this).height();
            let offset = $(this).offset().top - 200;
            let top = $(window).scrollTop();
            let id = $(this).attr('id');

            if (top > offset && top < offset + height) {
                $('.navbar ul li a').removeClass('active');
                $('.navbar').find(`[href="#${id}"]`).addClass('active');
            }
        });
    });

    // smooth scrolling
    $('a[href*="#"]').on('click', function (e) {
        e.preventDefault();
        $('html, body').animate({
            scrollTop: $($(this).attr('href')).offset().top,
        }, 500, 'linear')
    });

    // dark / light mode switch (choice is remembered on this device)
    function syncThemeButton(mode) {
        $('#theme-toggle i').attr('class', mode === 'dark' ? 'fas fa-sun' : 'fas fa-moon');
        $('#theme-toggle').attr('aria-label', mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
    syncThemeButton(document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
    $('#theme-toggle').click(function () {
        var mode = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', mode);
        try { localStorage.setItem('theme', mode); } catch (e) {}
        syncThemeButton(mode);
    });

    // contact form: opens the visitor's email app with a message addressed to you
    $("#contact-form").submit(function (event) {
        event.preventDefault();
        var f = this.elements;
        var body = "Name: " + f["name"].value + "\nEmail: " + f["email"].value + "\nPhone: " + f["phone"].value + "\n\n" + f["message"].value;
        window.location.href = "mailto:blogstar02@gmail.com?subject=" + encodeURIComponent("Portfolio message from " + f["name"].value) + "&body=" + encodeURIComponent(body);
        this.reset();
    });

});

document.addEventListener('visibilitychange',
    function () {
        if (document.visibilityState === "visible") {
            document.title = "Digital Marketer & Product Manager | Victor.dev";
            $("#favicon").attr("href", "assets/images/favicon.png");
        }
        else {
            document.title = "Come Back To Portfolio";
            $("#favicon").attr("href", "assets/images/favhand.png");
        }
    });


// typed js effect (follows "I work across")
var typed = new Typed(".typing-text", {
    strings: ["digital marketing", "content writing", "SEO and keyword research", "social media management", "paid ads on Meta, Google and TikTok", "user acquisition", "customer relations and care", "product management", "operations and procurement", "full stack, Android and web development"],
    loop: true,
    typeSpeed: 50,
    backSpeed: 25,
    backDelay: 500,
});

// Product-manager focus areas, shown before the skills in skills.json
const focusSkills = [
    { name: "Digital Marketing", fa: "fas fa-chart-line" },
    { name: "SEO & Keyword Research", fa: "fas fa-search" },
    { name: "Content Writing", fa: "fas fa-pen-nib" },
    { name: "Social Media Management", fa: "fas fa-share-alt" },
    { name: "Paid Ads: Meta, Google, TikTok", fa: "fas fa-ad" },
    { name: "Media Buying", fa: "fas fa-bullhorn" },
    { name: "User Acquisition", fa: "fas fa-users" },
    { name: "Customer Relations & Care", fa: "fas fa-headset" },
    { name: "Product Management", fa: "fas fa-cubes" },
    { name: "Product Design", fa: "fas fa-pencil-ruler" },
    { name: "Operations Management", fa: "fas fa-cogs" },
    { name: "Procurement", fa: "fas fa-shopping-cart" },
    { name: "Business Management", fa: "fas fa-briefcase" },
    { name: "International Bidding (UNGM)", fa: "fas fa-globe" },
    { name: "Full Stack Development", fa: "fas fa-laptop-code" },
    { name: "Android App Development", fa: "fab fa-android" },
    { name: "Web Development", fa: "fas fa-code" },
    { name: "DevOps", fa: "fas fa-server" },
    { name: "IT Support", fa: "fas fa-tools" }
];

// Featured product, shown before the projects in projects.json
const featuredProject = {
    name: "Linkslobby",
    desc: "A social game web app for Gen Z. Play. Confess. Connect. I worked on it as product designer, digital marketer, user acquisition specialist and DevOps engineer.",
    imageFile: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 450'><rect width='800' height='450' fill='%230b0b14'/><text x='400' y='215' font-size='72' font-weight='700' fill='%23fcd000' text-anchor='middle' font-family='sans-serif'>Linkslobby</text><text x='400' y='275' font-size='30' fill='%23ffffff' text-anchor='middle' font-family='sans-serif'>Play. Confess. Connect.</text></svg>",
    category: "saas",
    links: {
        view: "https://linkslobby.com",
        code: "https://github.com/victordev-Ops/Linkslobby"
    }
};

async function fetchData(type = "skills") {
    let response
    type === "skills" ?
        response = await fetch("skills.json")
        :
        response = await fetch("./projects/projects.json")
    const data = await response.json();
    return data;
}

function showSkills(skills) {
    let skillsContainer = document.getElementById("skillsContainer");
    let skillHTML = "";
    skills.forEach(skill => {
        const icon = skill.fa
            ? `<i class="${skill.fa}" style="font-size:3.4rem;color:#D93F00;"></i>`
            : `<img src=${skill.icon} alt="skill" />`;
        skillHTML += `
        <div class="bar">
              <div class="info">
                ${icon}
                <span>${skill.name}</span>
              </div>
            </div>`
    });
    skillsContainer.innerHTML = skillHTML;
}

function showProjects(projects) {
    let projectsContainer = document.querySelector("#work .box-container");
    let projectHTML = "";
    projects.slice(0, 10).filter(project => project.category != "android").forEach(project => {
        projectHTML += `
        <div class="box tilt">
      <img draggable="false" src="${project.imageFile || `/assets/images/projects/${project.image}.png`}" alt="project" />
      <div class="content">
        <div class="tag">
        <h3>${project.name}</h3>
        </div>
        <div class="desc">
          <p>${project.desc}</p>
          <div class="btns">
            <a href="${project.links.view}" class="btn" target="_blank"><i class="fas fa-eye"></i> View</a>
            <a href="${project.links.code}" class="btn" target="_blank">Code <i class="fas fa-code"></i></a>
          </div>
        </div>
      </div>
    </div>`
    });
    projectsContainer.innerHTML = projectHTML;

    VanillaTilt.init(document.querySelectorAll(".tilt"), {
        max: 15,
    });

    const srtop = ScrollReveal({
        origin: 'top',
        distance: '80px',
        duration: 1000,
        reset: true
    });
    srtop.reveal('.work .box', { interval: 200 });
}

fetchData().then(data => {
    showSkills([...focusSkills, ...data]);
});

fetchData("projects").then(data => {
    showProjects([featuredProject, ...data]);
});

VanillaTilt.init(document.querySelectorAll(".tilt"), {
    max: 15,
});

// disable developer mode
document.onkeydown = function (e) {
    if (e.keyCode == 123) {
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'C'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) {
        return false;
    }
}


/* ===== SCROLL REVEAL ANIMATION ===== */
const srtop = ScrollReveal({
    origin: 'top',
    distance: '80px',
    duration: 1000,
    reset: true
});

/* SCROLL HOME */
srtop.reveal('.home .content h3', { delay: 200 });
srtop.reveal('.home .content p', { delay: 200 });
srtop.reveal('.home .content .btn', { delay: 200 });

srtop.reveal('.home .image', { delay: 400 });
srtop.reveal('.home .linkedin', { interval: 600 });
srtop.reveal('.home .github', { interval: 800 });
srtop.reveal('.home .twitter', { interval: 1000 });
srtop.reveal('.home .telegram', { interval: 600 });

/* SCROLL ABOUT */
srtop.reveal('.about .content h3', { delay: 200 });
srtop.reveal('.about .content .tag', { delay: 200 });
srtop.reveal('.about .content p', { delay: 200 });
srtop.reveal('.about .content .box-container', { delay: 200 });
srtop.reveal('.about .content .resumebtn', { delay: 200 });

/* SCROLL SKILLS */
srtop.reveal('.skills .container', { interval: 200 });
srtop.reveal('.skills .container .bar', { delay: 400 });

/* SCROLL EDUCATION */
srtop.reveal('.education .box', { interval: 200 });

/* SCROLL PROJECTS */
srtop.reveal('.work .box', { interval: 200 });

/* SCROLL EXPERIENCE */
srtop.reveal('.experience .timeline', { delay: 400 });
srtop.reveal('.experience .timeline .container', { interval: 400 });

/* SCROLL CONTACT */
srtop.reveal('.contact .container', { delay: 400 });
srtop.reveal('.contact .container .form-group', { delay: 400 });
