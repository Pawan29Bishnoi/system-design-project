// Scroll-triggered animations using Intersection Observer
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-in');
    }
  });
}, observerOptions);

// Particle effect
function createParticles() {
  const particlesContainer = document.createElement('div');
  particlesContainer.className = 'particles';
  document.body.appendChild(particlesContainer);

  for (let i = 0; i < 50; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 10 + 's';
    particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
    particlesContainer.appendChild(particle);
  }
}

// Progress bar animation
function animateProgressBars() {
  const progressBars = document.querySelectorAll('.progress-fill');
  progressBars.forEach((bar, index) => {
    setTimeout(() => {
      const width = bar.style.width || '0%';
      bar.style.width = width;
    }, index * 200);
  });
}

// Interactive health assessment
function initHealthAssessment() {
  const assessmentTool = document.querySelector('.assessment-tool');
  if (!assessmentTool) return;

  const questions = assessmentTool.querySelectorAll('.question');
  const resultDiv = document.createElement('div');
  resultDiv.className = 'assessment-result';
  resultDiv.style.display = 'none';
  assessmentTool.appendChild(resultDiv);

  let currentQuestion = 0;
  let score = 0;

  function showQuestion(index) {
    questions.forEach((q, i) => {
      q.style.display = i === index ? 'block' : 'none';
    });
  }

  function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
      currentQuestion++;
      showQuestion(currentQuestion);
    } else {
      showResult();
    }
  }

  function showResult() {
    questions.forEach(q => q.style.display = 'none');
    let resultText = '';
    if (score <= 2) {
      resultText = 'Your health habits look good! Keep up the great work.';
    } else if (score <= 5) {
      resultText = 'You have some room for improvement. Consider incorporating more healthy habits.';
    } else {
      resultText = 'It\'s time to prioritize your health. Consult with a doctor for personalized advice.';
    }
    resultDiv.innerHTML = `<h3>Assessment Complete</h3><p>${resultText}</p>`;
    resultDiv.style.display = 'block';
  }

  questions.forEach((question, index) => {
    const options = question.querySelectorAll('.option-btn');
    options.forEach(option => {
      option.addEventListener('click', () => {
        options.forEach(opt => opt.classList.remove('selected'));
        option.classList.add('selected');
        score += parseInt(option.dataset.value || 0);
        setTimeout(() => nextQuestion(), 500);
      });
    });
  });

  showQuestion(0);
}

// Enhanced form validation
function enhanceFormValidation() {
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
      input.addEventListener('blur', function() {
        if (this.value.trim() === '') {
          this.style.borderColor = '#e74c3c';
          this.style.boxShadow = '0 0 0 3px rgba(231, 76, 60, 0.1)';
        } else {
          this.style.borderColor = '#52ab98';
          this.style.boxShadow = '0 0 0 3px rgba(82, 171, 152, 0.1)';
        }
      });

      input.addEventListener('focus', function() {
        this.style.borderColor = '#52ab98';
        this.style.boxShadow = '0 0 0 3px rgba(82, 171, 152, 0.1)';
      });
    });
  });
}

// Observe all cards and sections
document.addEventListener('DOMContentLoaded', () => {
  const elements = document.querySelectorAll('.card, section, .diagram, .progress-container, .assessment-tool');
  elements.forEach(el => observer.observe(el));

  // Add ripple effect to buttons
  const buttons = document.querySelectorAll('.btn, .option-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      this.appendChild(ripple);

      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = e.clientX - rect.left - size / 2 + 'px';
      ripple.style.top = e.clientY - rect.top - size / 2 + 'px';

      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Floating animation for hero elements
  const heroElements = document.querySelectorAll('.hero h2, .hero p');
  heroElements.forEach((el, index) => {
    el.style.animationDelay = `${index * 0.5}s`;
    el.classList.add('float');
  });

  // Initialize new features
  createParticles();
  animateProgressBars();
  initHealthAssessment();
  enhanceFormValidation();

  // Removed parallax effect to keep background static
});
