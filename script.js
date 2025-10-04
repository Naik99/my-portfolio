document.addEventListener("DOMContentLoaded", () => {
    const text = "I'M A SOFTWARE DEVELOPER";
    const textElement = document.querySelector(".hero p");
    let index = 0;
  
    function typeWriter() {
      if (index < text.length) {
        textElement.textContent = text.substring(0, index + 1);
        index++;
        setTimeout(typeWriter, 100);
      } else {
        setTimeout(() => {
          index = 0;
          typeWriter();
        }, 2000); // restart after pause
      }
    }
  
    typeWriter();
  });

  // Navbar background change on scroll
window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");
    navbar.classList.toggle("scrolled", window.scrollY > 50);
  });
  
  // Scroll spy effect (active section highlight)
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-links li a");
  
  window.addEventListener("scroll", () => {
    let current = "";
  
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 60; // adjust for navbar height
      const sectionHeight = section.clientHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute("id");
      }
    });
  
    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });
  