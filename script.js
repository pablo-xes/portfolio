
document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const loader = document.querySelector(".loader");
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  const navLinks = document.querySelectorAll(".nav a");
  const themeToggle = document.querySelector(".theme-toggle");
  const yearElement = document.querySelector(".year");

  const savedTheme = localStorage.getItem("portfolio-theme");

  if (savedTheme === "dark") {
    body.classList.add("dark-mode");
  }

  if (themeToggle) {
    const updateThemeIcon = () => {
      const isDark = body.classList.contains("dark-mode");

      themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
    };

    updateThemeIcon();

    themeToggle.addEventListener("click", () => {
      body.classList.toggle("dark-mode");

      const isDark = body.classList.contains("dark-mode");

      localStorage.setItem(
        "portfolio-theme",
        isDark ? "dark" : "light"
      );

      updateThemeIcon();
    });
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("active");

      menuToggle.classList.toggle("active", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("click", event => {
      if (
        !nav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        nav.classList.remove("active");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  window.addEventListener("load", () => {
    setTimeout(() => {
      if (loader) {
        loader.classList.add("hidden");
      }
    }, 700);
  });

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  const revealElements = document.querySelectorAll(
    ".reveal, .section-heading, .about-content, .education-card, .skill-card, .project-card, .contact-content"
  );

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }

  const sections = document.querySelectorAll("main section[id]");

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const currentId = entry.target.getAttribute("id");

            navLinks.forEach(link => {
              const isActive =
                link.getAttribute("href") === `#${currentId}`;

              link.classList.toggle("active", isActive);
            });
          }
        });
      },
      {
        threshold: 0.35
      }
    );

    sections.forEach(section => {
      sectionObserver.observe(section);
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  const header = document.querySelector(".header");

  const updateHeader = () => {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 30);
    }
  };

  updateHeader();

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  const resumeLinks = document.querySelectorAll(
    'a[href="MyResume.docx"]'
  );

  resumeLinks.forEach(link => {
    link.setAttribute("download", "MyResume.docx");
  });
});
