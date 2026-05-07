const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", (e) => {
  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", (e) => {
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-line");
});

// Modal Functionality
const joinModal = document.getElementById("join-modal");
const getStartedModal = document.getElementById("get-started-modal");
const exploreModal = document.getElementById("explore-modal");

// Form references
const joinForm = document.getElementById("join-form");
const getStartedForm = document.getElementById("get-started-form");

// Button references
const joinNowLink = document.getElementById("join-now-link");
const navJoinBtn = document.getElementById("nav-join-btn");
const exploreMoreBtn = document.getElementById("explore-more-btn");
const getStartedBtn = document.getElementById("get-started-btn");
const getStartedModalBtn = document.getElementById("get-started-modal-btn");
const closeButtons = document.querySelectorAll(".close");

// Open Join Modal
function openJoinModal() {
  joinModal.style.display = "block";
}

// Open Get Started Modal
function openGetStartedModal() {
  getStartedModal.style.display = "block";
}

// Open Explore Modal
function openExploreModal() {
  exploreModal.style.display = "block";
}

// Close Modal
function closeModal(modal) {
  modal.style.display = "none";
}

// Event listeners for opening modals
joinNowLink.addEventListener("click", (e) => {
  e.preventDefault();
  openJoinModal();
});

navJoinBtn.addEventListener("click", openJoinModal);
exploreMoreBtn.addEventListener("click", openExploreModal);
getStartedBtn.addEventListener("click", openGetStartedModal);
getStartedModalBtn.addEventListener("click", openGetStartedModal);

const choosePlanButtons = document.querySelectorAll(".choose-plan-btn");
choosePlanButtons.forEach((button) => {
  button.addEventListener("click", () => {
    openJoinModal();
  });
});

const serviceButtons = document.querySelectorAll(".service__btn");
serviceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    openJoinModal();
  });
});

// Event listeners for closing modals
closeButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.target.closest(".modal").style.display = "none";
  });
});

// Close modal when clicking outside
window.addEventListener("click", (e) => {
  if (e.target === joinModal) {
    closeModal(joinModal);
  }
  if (e.target === getStartedModal) {
    closeModal(getStartedModal);
  }
  if (e.target === exploreModal) {
    closeModal(exploreModal);
  }
});

// Handle Join Form submission
joinForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("join-email").value;
  const membership = document.getElementById("join-membership").value;
  alert(
    `Welcome! Your membership has been confirmed.\n\nWe'll send confirmation details to ${email}\nMembership: ${membership}\n\nThank you for joining NextGen Fitness!`
  );
  joinForm.reset();
  closeModal(joinModal);
});

// Handle Get Started Form submission
getStartedForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("started-name").value;
  const email = document.getElementById("started-email").value;
  alert(
    `Thank you ${name}!\n\nYour consultation appointment has been requested.\n\nOur fitness experts will contact you at ${email} to schedule your free consultation.\n\nGet ready to transform your life!`
  );
  getStartedForm.reset();
  closeModal(getStartedModal);
});

// Navigation buttons and link scroll functionality
const allNavTargets = document.querySelectorAll("a[href^='#'], button.nav__link[data-target]");
allNavTargets.forEach((link) => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href");
    const targetId = link.dataset.target || (href && href.startsWith("#") ? href.substring(1) : null);

    if (targetId) {
      e.preventDefault();
      
      // Close mobile menu if open
      if (navLinks.classList.contains("open")) {
        navLinks.classList.remove("open");
        menuBtnIcon.setAttribute("class", "ri-menu-line");
      }
      
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        setTimeout(() => {
          targetElement.scrollIntoView({ 
            behavior: "smooth",
            block: "start"
          });
        }, 50);
      }
    }
  });
});

// Direct anchor link support for page load
document.addEventListener("DOMContentLoaded", () => {
  const hash = window.location.hash;
  if (hash && hash !== "#") {
    const targetId = hash.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      setTimeout(() => {
        targetElement.scrollIntoView({ 
          behavior: "smooth",
          block: "start"
        });
      }, 500);
    }
  }
});

const scrollRevealOption = {
  origin: "bottom",
  distance: "50px",
  duration: 1000,
};

ScrollReveal().reveal(".header__image img", {
  ...scrollRevealOption,
  origin: "right",
});
ScrollReveal().reveal(".header__content h1", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".header__content h2", {
  ...scrollRevealOption,
  delay: 1000,
});
ScrollReveal().reveal(".header__content p", {
  ...scrollRevealOption,
  delay: 1500,
});
ScrollReveal().reveal(".header__btn", {
  ...scrollRevealOption,
  delay: 2000,
});

ScrollReveal().reveal(".about__image img", {
  ...scrollRevealOption,
  origin: "left",
});
ScrollReveal().reveal(".about__content .section__header", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".about__content p", {
  ...scrollRevealOption,
  delay: 1000,
});
ScrollReveal().reveal(".about__btn", {
  ...scrollRevealOption,
  delay: 1500,
});

ScrollReveal().reveal(".service__card", {
  duration: 1000,
  interval: 500,
});

ScrollReveal().reveal(".facility__content .section__header", {
  ...scrollRevealOption,
});
ScrollReveal().reveal(".facility__content p", {
  ...scrollRevealOption,
  delay: 500,
});

ScrollReveal().reveal(".mentor__card", {
  ...scrollRevealOption,
  interval: 500,
});

ScrollReveal().reveal(".banner__content h2", {
  ...scrollRevealOption,
});
ScrollReveal().reveal(".banner__content p", {
  ...scrollRevealOption,
  delay: 500,
});

ScrollReveal().reveal(".testimonial__card", {
  ...scrollRevealOption,
  interval: 500,
});

ScrollReveal().reveal(".pricing__card", {
  ...scrollRevealOption,
  interval: 300,
});

ScrollReveal().reveal(".benefit__card", {
  ...scrollRevealOption,
  interval: 300,
});
