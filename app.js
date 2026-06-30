/* TaichiSlim — Quiz Flow Logic */

let currentStep = 0;
const answers = {};

function goToStep(stepNum) {
  const current = document.querySelector('.step.active');
  const next = document.getElementById('step-' + stepNum);
  if (!next) return;
  if (current) current.classList.remove('active');
  next.classList.add('active');
  currentStep = stepNum;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function selectOption(el, stepNum) {
  const parent = el.closest('.options-grid');
  parent.querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  answers['step_' + stepNum] = el.querySelector('.option-text').textContent.trim();

  setTimeout(() => goToStep(stepNum + 1), 380);
}

function goToResults() {
  const email = document.getElementById('email-input').value.trim();
  if (!email || !email.includes('@')) {
    document.getElementById('email-input').style.borderColor = '#EF4444';
    document.getElementById('email-input').focus();
    return;
  }
  document.getElementById('email-input').style.borderColor = '';
  answers.email = email;

  goToStep('loading');
  runLoadingAnimation();
}

function runLoadingAnimation() {
  const bar = document.getElementById('loading-bar');
  const steps = ['ls1', 'ls2', 'ls3', 'ls4'];
  const widths = [20, 45, 72, 100];
  let idx = 0;

  const tick = () => {
    if (idx >= steps.length) {
      setTimeout(() => goToStep('results'), 500);
      return;
    }
    bar.style.width = widths[idx] + '%';
    document.getElementById(steps[idx]).classList.add('active');
    idx++;
    setTimeout(tick, 900);
  };

  setTimeout(tick, 300);
}

function scrollToPricing() {
  document.getElementById('pricing').scrollIntoView({ behavior: 'smooth' });
}

function trackCTA(plan) {
  // Facebook Pixel event — replace with real fbq calls in production
  if (typeof fbq === 'function') {
    fbq('track', 'InitiateCheckout', { content_name: plan });
  }
  // Redirect to checkout
  window.location.href = 'checkout.html?plan=' + plan;
}

function toggleFaq(btn) {
  const answer = btn.nextElementSibling;
  const isOpen = btn.classList.contains('open');

  document.querySelectorAll('.faq-question.open').forEach(b => {
    b.classList.remove('open');
    b.nextElementSibling.classList.remove('open');
  });

  if (!isOpen) {
    btn.classList.add('open');
    answer.classList.add('open');
  }
}

// UTM param capture for analytics
(function captureUTMs() {
  const params = new URLSearchParams(window.location.search);
  ['utm_source','utm_medium','utm_campaign','utm_content','utm_term',
   'campaign_id','adset_id','ad_id','placement','gender'].forEach(k => {
    const v = params.get(k);
    if (v && v !== '{{' + k + '}}') answers[k] = v;
  });
})();
