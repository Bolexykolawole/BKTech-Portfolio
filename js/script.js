/*==================================================
        BKTECH PORTFOLIO
        script.js
==================================================*/

"use strict";

/*=============================================
        PRELOADER
==============================================*/

window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");

  if (preloader) {
    preloader.style.opacity = "0";

    setTimeout(() => {
      preloader.style.display = "none";
    }, 700);
  }
});

/*=============================================
        STICKY NAVBAR
==============================================*/

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
});

/*=============================================
        MOBILE MENU
==============================================*/

const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");

  menuBtn.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

/*=============================================
        SCROLL PROGRESS BAR
==============================================*/

const progressBar = document.getElementById("progressBar");

window.addEventListener("scroll", () => {
  const scroll = window.scrollY;

  const height =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  const progress = (scroll / height) * 100;

  progressBar.style.width = progress + "%";
});

/*=============================================
        BACK TO TOP
==============================================*/

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,

    behavior: "smooth",
  });
});

/*=============================================
        ACTIVE NAVIGATION
==============================================*/

const sections = document.querySelectorAll("section");

const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const top = section.offsetTop - 150;

    const height = section.clientHeight;

    if (scrollY >= top) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

/*=============================================
        TYPING EFFECT
==============================================*/

const typing = document.getElementById("typing");

const words = [
  "Web Developer",

  "Frontend Developer",

  "UI / UX Designer",

  "Graphics Designer",

  "Content Writer",

  "Tech Enthusiast",
];

let wordIndex = 0;

let charIndex = 0;

let deleting = false;

function typeEffect() {
  const current = words[wordIndex];

  if (!deleting) {
    typing.textContent = current.substring(0, charIndex++);

    if (charIndex > current.length) {
      deleting = true;

      setTimeout(typeEffect, 1500);

      return;
    }
  } else {
    typing.textContent = current.substring(0, charIndex--);

    if (charIndex < 0) {
      deleting = false;

      wordIndex++;

      if (wordIndex >= words.length) {
        wordIndex = 0;
      }
    }
  }

  setTimeout(typeEffect, deleting ? 60 : 120);
}

typeEffect();

/*==================================================
        COUNTER ANIMATION
==================================================*/

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const counter = entry.target;

      const target = Number(counter.dataset.target);

      let current = 0;

      const increment = Math.max(1, Math.ceil(target / 100));

      const updateCounter = () => {
        current += increment;

        if (current >= target) {
          counter.innerText = target + "+";
        } else {
          counter.innerText = current;

          requestAnimationFrame(updateCounter);
        }
      };

      updateCounter();

      counterObserver.unobserve(counter);
    });
  },
  {
    threshold: 0.5,
  },
);

counters.forEach((counter) => counterObserver.observe(counter));

/*==================================================
        SKILL BAR ANIMATION
==================================================*/

const progressBars = document.querySelectorAll(".progress-bar");

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = "running";
      }
    });
  },
  {
    threshold: 0.5,
  },
);

progressBars.forEach((bar) => {
  bar.style.animationPlayState = "paused";

  skillObserver.observe(bar);
});

/*==================================================
        SMOOTH SCROLLING
==================================================*/

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",

        block: "start",
      });
    }
  });
});

/*==================================================
        PORTFOLIO FILTER
==================================================*/

const filterButtons = document.querySelectorAll(".portfolio-filter button");

const portfolioCards = document.querySelectorAll(".portfolio-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));

    button.classList.add("active");

    const filter = button.innerText.toLowerCase();

    portfolioCards.forEach((card) => {
      if (filter === "all") {
        card.style.display = "block";

        return;
      }

      const title = card.innerText.toLowerCase();

      card.style.display = title.includes(filter) ? "block" : "none";
    });
  });
});

/*==================================================
        CONTACT FORM VALIDATION
==================================================*/

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const inputs = this.querySelectorAll("input, textarea");

    let valid = true;

    inputs.forEach((input) => {
      if (input.value.trim() === "") {
        input.style.border = "2px solid red";

        valid = false;
      } else {
        input.style.border = "2px solid #00ff88";
      }
    });

    if (valid) {
      alert("✅ Thank you! Your message has been received.");

      this.reset();
    }
  });
}

/*==================================================
        NEWSLETTER
==================================================*/

const newsletter = document.querySelector(".newsletter-form");

if (newsletter) {
  newsletter.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = this.querySelector("input");

    if (email.value.trim() === "") {
      alert("Please enter your email.");

      return;
    }

    alert("🎉 Successfully Subscribed!");

    email.value = "";
  });
}

/*==================================================
        IMAGE HOVER EFFECT
==================================================*/

document.querySelectorAll(".portfolio-card").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-12px)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0)";
  });
});

/*==================================================
        REVEAL ELEMENTS
==================================================*/

const revealItems = document.querySelectorAll(
  ".service-card,.tool-card,.counter-box,.testimonial-card",
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-up");
      }
    });
  },
  {
    threshold: 0.2,
  },
);

revealItems.forEach((item) => {
  revealObserver.observe(item);
});

/*==================================================
        NAVBAR SHADOW
==================================================*/

window.addEventListener("scroll", () => {
  if (window.scrollY > 80) {
    header.style.boxShadow = "0 8px 30px rgba(0,0,0,.35)";
  } else {
    header.style.boxShadow = "none";
  }
});

/*==================================================
        CURRENT YEAR
==================================================*/

const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

/*==================================================
        CONSOLE MESSAGE
==================================================*/

console.log(
  "%cBKTech Portfolio Loaded Successfully 🚀",

  "color:#00ff88;font-size:18px;font-weight:bold;",
);

/*==================================================
        END OF SCRIPT.JS
==================================================*/
