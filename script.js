// Smooth scroll for older browsers (fallback)

document.querySelectorAll('a[href^="#"]').forEach(link => {

  link.addEventListener('click', function (e) {

    e.preventDefault();

    const target = document.querySelector(this.getAttribute('href'));

    if (target) {

      target.scrollIntoView({ behavior: 'smooth' });

    }

  });

});

// Contact form submission demo

document.getElementById('contact-form').addEventListener('submit', function (e) {

  e.preventDefault();

  alert('Thank you for your message, RASHMIYA!');

  this.reset();

});