$(document).ready(function () {

  // sticky header
  $(window).scroll(function () {
    if ($(this).scrollTop() > 1) {
      $(".header-area").addClass("sticky");
    } else {
      $(".header-area").removeClass("sticky");
    }
    updateActiveSection();
  });

  // ---- Navbar click scroll with correct offset ----
  $(".header ul li a").click(function (e) {
    e.preventDefault();
    var target = $(this).attr("href");

    if (target === "#home") {
      $("html, body").animate({ scrollTop: 0 }, 300);
    } else {
      var headerH = $(".header-area").outerHeight() || 56;
      var offset = $(target).offset().top - headerH - 16;
      $("html, body").animate({ scrollTop: offset }, 300);
    }

    $(".header ul li a").removeClass("active");
    $(this).addClass("active");
  });

  // ---- Typed.js for Name ----
  if (document.getElementById("typed-name")) {
    new Typed("#typed-name", {
      strings: ["Giridhar <br><span class='name-accent'>Yuvaraj</span>"],
      typeSpeed: 100, // Slower for a neat look
      startDelay: 600,
      loop: false,
      showCursor: false
    });
  }

  // ---- Snappier ScrollReveal ----
  const sr = ScrollReveal({
    distance: "50px",
    duration: 800,
    delay: 100,
    reset: false
  });

  // Home Section
  sr.reveal(".home-eyebrow", { origin: "top", delay: 100 });
  sr.reveal(".profile-text h1", { origin: "left", delay: 200 });
  sr.reveal(".home-divider", { origin: "left", delay: 300 });
  sr.reveal(".profile-text p", { origin: "left", delay: 400 });
  sr.reveal(".btn-group", { origin: "bottom", delay: 500 });
  sr.reveal(".profile-text .social", { origin: "bottom", delay: 600 });
  sr.reveal(".home-photo-wrap", { origin: "right", delay: 300, distance: "80px" });

  // About Section
  sr.reveal(".about-content", { origin: "left" });
  sr.reveal(".about-skills", { origin: "right" });

  // Education & Internship
  sr.reveal(".education .title, .internship .title", { origin: "top" });
  sr.reveal(".timeline-item", { origin: "bottom", interval: 100 });

  // Projects
  sr.reveal(".project-heading", { origin: "top" });
  sr.reveal(".project-sub", { origin: "top", delay: 100 });
  sr.reveal(".carousel-viewport", { origin: "bottom", delay: 200, distance: "30px" });

  // Contact
  sr.reveal(".contact-title", { origin: "top" });
  sr.reveal(".contact", { origin: "bottom", delay: 200 });

  // Contact form
  const scriptURL = "https://script.google.com/macros/s/AKfycbyZjx0laf1jGokIOwY0YXPWXXLUzShugn-TpV9CHFPoVSZZ_DjyInZjMJeOKlYGGpQ2/exec";
  const form = document.forms["submitToGoogleSheet"];
  const msg = document.getElementById("msg");

  form.addEventListener("submit", e => {
    e.preventDefault();
    msg.innerHTML = "Sending message...";
    
    fetch(scriptURL, { 
      method: "POST", 
      body: new URLSearchParams(new FormData(form))
    })
      .then(response => {
        if (response.ok || response.type === 'opaque') {
          msg.innerHTML = "Message sent successfully!";
          setTimeout(() => (msg.innerHTML = ""), 5000);
          form.reset();
        } else {
          throw new Error('Server returned ' + response.status);
        }
      })
      .catch(error => {
        msg.innerHTML = "Error sending message. Check console for details.";
        console.error("Submission Error:", error);
      });
  });

  // Mobile menu toggle
  $(".menu_icon").click(function () {
    $(".navbar").toggleClass("active");
    $(this).find("i").toggleClass("fa-bars fa-xmark");
  });

  // Close mobile menu when clicking a link
  $(".navbar li a").click(function () {
    $(".navbar").removeClass("active");
    $(".menu_icon i").removeClass("fa-xmark").addClass("fa-bars");
  });

});

function updateActiveSection() {
  var scrollPosition = $(window).scrollTop();
  if (scrollPosition === 0) {
    $(".header ul li a").removeClass("active");
    $(".header ul li a[href='#home']").addClass("active");
    return;
  }
  $("section").each(function () {
    var target = $(this).attr("id");
    var offset = $(this).offset().top;
    var height = $(this).outerHeight();
    if (scrollPosition >= offset - 40 && scrollPosition < offset + height - 40) {
      $(".header ul li a").removeClass("active");
      $(".header ul li a[href='#" + target + "']").addClass("active");
    }
  });
}

// Theme toggle
const themeIcon = document.getElementById("theme-icon");
themeIcon.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    themeIcon.classList.replace("fa-moon", "fa-sun");
    localStorage.setItem("theme", "dark");
  } else {
    themeIcon.classList.replace("fa-sun", "fa-moon");
    localStorage.setItem("theme", "light");
  }
});

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeIcon.classList.replace("fa-moon", "fa-sun");
}

// ---- Responsive Carousel ----
const track = document.querySelector(".carousel-track");
const cards = document.querySelectorAll(".project-card");
const prevBtn = document.querySelector(".arrow.left");
const nextBtn = document.querySelector(".arrow.right");

let currentIndex = 0;

function getVisibleCards() {
  if (window.innerWidth <= 767) return 1;
  if (window.innerWidth <= 1050) return 2;
  return 3;
}

function getMaxIndex() {
  return cards.length - getVisibleCards();
}

function getCardWidth() {
  if (cards.length === 0) return 0;
  const cardStyle = window.getComputedStyle(cards[0]);
  return cards[0].offsetWidth + parseInt(cardStyle.marginLeft) + parseInt(cardStyle.marginRight);
}

function slideCarousel() {
  const offset = currentIndex * getCardWidth();
  track.style.transform = `translateX(-${offset}px)`;
}

nextBtn.addEventListener("click", () => {
  if (currentIndex < getMaxIndex()) {
    currentIndex++;
  } else {
    currentIndex = 0; // Loop back to start (optional)
  }
  slideCarousel();
});

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
  } else {
    currentIndex = getMaxIndex(); // Loop to end (optional)
  }
  slideCarousel();
});

// Update on resize
window.addEventListener("resize", () => {
  currentIndex = 0;
  slideCarousel();
});