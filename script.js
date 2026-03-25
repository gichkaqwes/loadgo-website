// Sticky header
window.addEventListener('scroll', () => {
  document.getElementById('header').classList.toggle('scrolled', window.scrollY > 60);
});

// Mobile menu
function toggleMenu() {
  document.getElementById('mobNav').classList.toggle('open');
}

// Cookie banner
(function() {
  if (!localStorage.getItem('cookieChoice')) {
    setTimeout(() => document.getElementById('cookieBanner').classList.add('visible'), 1200);
  }
})();
function cookieAccept() {
  localStorage.setItem('cookieChoice', 'accepted');
  document.getElementById('cookieBanner').classList.remove('visible');
}
function cookieDecline() {
  localStorage.setItem('cookieChoice', 'declined');
  document.getElementById('cookieBanner').classList.remove('visible');
}

// Emergency banner
function closeEmergency() {
  const b = document.getElementById('emergencyBanner');
  b.classList.add('hidden');
  document.body.classList.add('banner-closed');
}

// Reveal on scroll
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(el => {
    if (el.isIntersecting) el.target.classList.add('visible');
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal, .reveal-delay').forEach(el => revealObserver.observe(el));

// Staggered card animations
const staggerObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const delay = (parseInt(el.getAttribute('data-stagger') || '0')) * 100;
    setTimeout(() => el.classList.add('visible'), delay);
    staggerObserver.unobserve(el);
  });
}, { threshold: 0.1 });
document.querySelectorAll('.stagger-card').forEach(el => staggerObserver.observe(el));

// Animated counters
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseFloat(el.getAttribute('data-target'));
    const isDecimal = el.hasAttribute('data-decimal');
    const isK = el.getAttribute('data-format') === 'k';
    const duration = 1800;
    const steps = 60;
    const stepVal = target / steps;
    let current = 0;
    let count = 0;
    const timer = setInterval(() => {
      count++;
      current += stepVal;
      if (count >= steps) {
        current = target;
        clearInterval(timer);
      }
      if (isK) {
        el.textContent = current >= 1000 ? (current / 1000).toFixed(0) + ',000' : Math.floor(current);
      } else if (isDecimal) {
        el.textContent = current.toFixed(1);
      } else {
        el.textContent = Math.floor(current);
      }
    }, duration / steps);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-num[data-target]').forEach(el => counterObserver.observe(el));

// FAQ
function toggleFaq(btn) {
  const answer = btn.nextElementSibling;
  const isOpen = answer.classList.contains('open');
  document.querySelectorAll('.faq-a.open').forEach(a => a.classList.remove('open'));
  document.querySelectorAll('.faq-q.open').forEach(b => b.classList.remove('open'));
  if (!isOpen) {
    answer.classList.add('open');
    btn.classList.add('open');
  }
}

// Hero mini form
function heroFormSubmit() {
  const from = document.getElementById('hfFrom').value.trim();
  const to = document.getElementById('hfTo').value.trim();
  const phone = document.getElementById('hfPhone').value.trim();
  if (!from || !to || !phone) {
    alert('Please fill in all 3 fields to get your quote.');
    return;
  }
  const msg = encodeURIComponent(`Hi! I'd like a quote.\nFrom: ${from}\nTo: ${to}\nPhone: ${phone}`);
  window.open(`https://wa.me/447700000000?text=${msg}`, '_blank');
}

// Quote form
function submitForm(e) {
  e.preventDefault();
  const from = document.getElementById('from').value;
  const to = document.getElementById('to').value;
  const date = document.getElementById('date').value;
  const size = document.getElementById('size').value;
  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;
  const subject = encodeURIComponent(`Quote: ${size || 'Move'} — ${from} to ${to}`);
  const body = encodeURIComponent(`Name: ${name}\nPhone: ${phone}\nFrom: ${from}\nTo: ${to}\nDate: ${date}\nSize: ${size}`);
  document.getElementById('formStep1').style.display = 'none';
  document.getElementById('formStep2').style.display = 'block';
  window.open(`mailto:loadgoremovals@gmail.com?subject=${subject}&body=${body}`, '_blank');
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
    }
  });
});
