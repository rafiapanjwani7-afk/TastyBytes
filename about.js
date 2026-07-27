document.addEventListener('DOMContentLoaded', () => {

  // 1. Mobile Navbar Toggle Logic
  const togglerBtn = document.getElementById('navbarTogglerBtn');
  const collapseMenu = document.getElementById('aboutNavbarCollapse');

  if (togglerBtn && collapseMenu) {
    togglerBtn.addEventListener('click', () => {
      collapseMenu.classList.toggle('show');
    });
  }

  // 2. Animated Stats Counter Logic
  const counters = document.querySelectorAll('.count-num');
  const speed = 60; // Lower is faster

  const startCounter = () => {
    counters.forEach(counter => {
      const updateCount = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const inc = Math.ceil(target / speed);

        if (count < target) {
          counter.innerText = count + inc > target ? target : count + inc;
          setTimeout(updateCount, 40);
        } else {
          counter.innerText = target + (target === 100 ? '' : '+');
        }
      };
      updateCount();
    });
  };

  // Trigger Counter Animation when visible
  let animated = false;
  window.addEventListener('scroll', () => {
    const counterSection = document.querySelector('.count-num');
    if (counterSection) {
      const position = counterSection.getBoundingClientRect().top;
      const screenPosition = window.innerHeight;

      if (position < screenPosition && !animated) {
        startCounter();
        animated = true;
      }
    }
  });

  // Run immediately if already in view
  startCounter();
});
tsParticles.load("tsparticles", {
  fpsLimit: 60,
  particles: {
    number: {
      value: 40,
      density: {
        enable: true,
        value_area: 800
      }
    },
    color: {
      value: ["#dc3545", "#ffc107", "#6c757d"]
    },
    shape: {
      type: "circle"
    },
    opacity: {
      value: 0.3,
      random: true
    },
    size: {
      value: { min: 2, max: 5 }
    },
    move: {
      enable: true,
      speed: 1.5,
      direction: "top",
      random: true,
      straight: false,
      outModes: {
        default: "out"
      }
    }
  },
  interactivity: {
    events: {
      onHover: {
        enable: false
      },
      onClick: {
        enable: true,
        mode: "push"
      }
    },
    modes: {
      push: {
        quantity: 30
      }
    }
  },
  detectRetina: true
});
// Mobile Toggler Manual Fix
document.addEventListener('DOMContentLoaded', () => {
  const navbarToggler = document.querySelector('.navbar-toggler');
  const navbarCollapse = document.getElementById('navbarNav');

  if (navbarToggler && navbarCollapse) {
    navbarToggler.addEventListener('click', () => {
      navbarCollapse.classList.toggle('show');
    });

    // Links click karne par mobile menu auto-close ho jaye
    const navLinks = navbarCollapse.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navbarCollapse.classList.remove('show');
      });
    });
  }
});
