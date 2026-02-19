const links = document.querySelectorAll(".nav-links a");
const sections = [...document.querySelectorAll("main section")];
const reveals = document.querySelectorAll(".reveal");
const themeToggle = document.querySelector(".theme-toggle");
const menuToggle = document.querySelector(".menu-toggle");
const navActions = document.querySelector(".nav-actions");
const navLinks = document.querySelector(".nav-links");
const words = document.querySelectorAll(".word");

const themeStorageKey = "portfolio-theme";

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.2 },
);

reveals.forEach((section) => observer.observe(section));

const setTheme = (mode) => {
  document.body.setAttribute("data-theme", mode);
  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", mode === "dark");
    themeToggle.setAttribute(
      "aria-label",
      mode === "dark" ? "Switch to light mode" : "Switch to dark mode",
    );
  }
};

const storedTheme = localStorage.getItem(themeStorageKey);
const initialTheme = storedTheme || "dark";
setTheme(initialTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const currentTheme = document.body.getAttribute("data-theme") || "light";
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    localStorage.setItem(themeStorageKey, nextTheme);
    setTheme(nextTheme);
  });
}

const closeMenu = () => {
  if (!navActions || !menuToggle) return;
  navActions.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
};

if (menuToggle && navActions) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navActions.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
}

if (navLinks) {
  navLinks.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      closeMenu();
    }
  });
}

window.addEventListener("resize", () => {
  if (window.innerWidth > 860) {
    closeMenu();
  }
});

const setActive = () => {
  const offset = window.scrollY + 120;
  let current = sections[0]?.id || "";
  sections.forEach((section) => {
    if (offset >= section.offsetTop) {
      current = section.id;
    }
  });
  links.forEach((link) => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${current}`,
    );
  });
};

setActive();
window.addEventListener("scroll", setActive);

words.forEach((word) => {
  const letters = word.textContent.split("");
  word.textContent = "";
  letters.forEach((letter) => {
    const span = document.createElement("span");
    span.textContent = letter;
    span.className = "letter";

    word.appendChild(span);
  });
});

let currentWordIndex = 0;
let maxWordIndex = words.length - 1;

words[currentWordIndex].style.opacity = "1";
let changeText = () => {
  const currentWord = words[currentWordIndex];
  const nextWordIndex =
    currentWordIndex === maxWordIndex ? 0 : currentWordIndex + 1;
  const nextWord = words[nextWordIndex];
  Array.from(currentWord.children).forEach((letter, i) => {
    setTimeout(() => {
      letter.className = "letter out";
    }, i * 80);
  });
  nextWord.style.opacity = "1";
  Array.from(nextWord.children).forEach((letter, i) => {
    letter.className = "letter behind";
    setTimeout(
      () => {
        letter.className = "letter in";
      },
      340 + i * 80,
    );
  });
  currentWordIndex =
    currentWordIndex === maxWordIndex ? 0 : currentWordIndex + 1;
};

changeText();
setInterval(changeText, 3000);

const animateCounters = () => {
  const cpNumbers = document.querySelectorAll(".cp-number");
  const ratingElements = document.querySelectorAll(".rating");

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          cpNumbers.forEach((element) => {
            if (!element.classList.contains("counted")) {
              const targetText = element.textContent;
              const targetNumber = parseInt(targetText.replace(/\D/g, ""));
              const hasPlus = targetText.includes("+");

              animateCounter(element, targetNumber, 1000, hasPlus);
              element.classList.add("counted");
            }
          });

          ratingElements.forEach((element) => {
            if (!element.classList.contains("rated")) {
              const ratingText = element.textContent;
              const ratingMatch = ratingText.match(/(\d{3,4})/);

              if (ratingMatch) {
                const ratingValue = parseInt(ratingMatch[1]);
                const originalText = element.textContent;

                animateRating(element, ratingValue, 1000, originalText);
                element.classList.add("rated");
              }
            }
          });
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 },
  );

  const solvingSection = document.getElementById("solving");
  if (solvingSection) {
    counterObserver.observe(solvingSection);
  }
};

// Counter animation function for problem counts
const animateCounter = (element, target, duration, hasPlus = false) => {
  const start = 0;
  const startTime = performance.now();

  const updateCounter = (currentTime) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    const current = Math.floor(progress * target);
    element.textContent = current + (hasPlus ? "+" : "");

    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target + (hasPlus ? "+" : "");
    }
  };

  requestAnimationFrame(updateCounter);
};

// Counter animation function for rating numbers
const animateRating = (element, target, duration, originalText) => {
  const startTime = performance.now();

  const updateRating = (currentTime) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    const current = Math.floor(progress * target);
    const newText = originalText.replace(/\d{3,4}/, current);
    element.textContent = newText;

    if (progress < 1) {
      requestAnimationFrame(updateRating);
    } else {
      element.textContent = originalText;
    }
  };

  requestAnimationFrame(updateRating);
};

// Initialize counter animations when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", animateCounters);
} else {
  animateCounters();
}

const scrollToTopBtn = document.getElementById("scrollToTop");

if (scrollToTopBtn) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      scrollToTopBtn.classList.add("visible");
    } else {
      scrollToTopBtn.classList.remove("visible");
    }
  });

  scrollToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

(function () {
  emailjs.init({
    publicKey: "0PiQCGvdBz-_ur88D",
  });
})();

const contactForm = document.getElementById("contact-form");
const formMessage = contactForm?.querySelector(".form-message");
const btnText = contactForm?.querySelector(".btn-text");
const btnLoading = contactForm?.querySelector(".btn-loading");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    if (btnText) btnText.style.display = "none";
    if (btnLoading) btnLoading.style.display = "inline-flex";
    if (formMessage) formMessage.style.display = "none";

    emailjs
      .sendForm("service_kdvd90j", "template_iavruwd", this)
      .then(
        function () {
          if (formMessage) {
            formMessage.textContent =
              "✓ Message sent successfully! I'll get back to you soon.";
            formMessage.className = "form-message success";
            formMessage.style.display = "block";

            setTimeout(() => {
              formMessage.style.display = "none";
            }, 5000);
          }
          contactForm.reset();
        },
        function (error) {
          if (formMessage) {
            formMessage.textContent =
              "Failed to send message. Please try again or email me directly.";
            formMessage.className = "form-message error";
            formMessage.style.display = "block";

            setTimeout(() => {
              formMessage.style.display = "none";
            }, 5000);
          }
          console.error("EmailJS Error:", error);
        },
      )
      .finally(function () {
        if (btnText) btnText.style.display = "inline";
        if (btnLoading) btnLoading.style.display = "none";
      });
  });
}
