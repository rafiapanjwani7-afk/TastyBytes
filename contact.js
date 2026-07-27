// document.addEventListener('DOMContentLoaded', () => {
//   // 1. Initialize tsParticles
//   if (typeof tsParticles !== 'undefined') {
//     tsParticles.load("tsparticles", {
//       fullScreen: { enable: true, zIndex: -1 },
//       particles: {
//         number: { value: 30, density: { enable: true, value_area: 800 } },
//         color: { value: ["#dc3545", "#ffc107", "#ffffff"] },
//         shape: { type: "circle" },
//         opacity: { value: 0.5, random: true },
//         size: { value: 4, random: true },
//         move: { enable: true, speed: 1.5, direction: "none", random: true }
//       }
//     });
//   }

  // 2. Handle Contact Form Submission with SweetAlert2
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('contactName').value;

      Swal.fire({
        title: '<strong>Message Sent! 🚀</strong>',
        text: `Thank you ${name}, we have received your message and will get back to you soon.`,
        icon: 'success',
        confirmButtonText: 'Awesome! 👍',
        confirmButtonColor: '#dc3545'
      });

      contactForm.reset();
    });
  };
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
