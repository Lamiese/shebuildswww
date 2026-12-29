// She Builds WWW
(function () {
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelectorAll('.nav-links a');

  function onScroll() { if (header) header.classList.toggle('scrolled', window.scrollY > 20); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  function setMenu(open) {
    if (!toggle) return;
    document.body.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (toggle) toggle.addEventListener('click', function () { setMenu(!document.body.classList.contains('nav-open')); });
  links.forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  var projectType = document.getElementById('f-type');
  var message = document.getElementById('f-msg');
  var optionalLabel = document.getElementById('f-msg-optional');
  if (projectType && message) {
    function updateCallFields() {
      var isCall = projectType.value === 'Free 15-minute strategy call';
      var isDeposit = projectType.value.indexOf('Deposit request — ')===0;
      message.required = isCall;
      if (optionalLabel) optionalLabel.textContent = isCall ? '(required)' : '(optional)';
      var button = document.querySelector('.form button[type="submit"]');
      if (button) button.textContent = isCall ? 'Request Free Strategy Call' : isDeposit ? 'Request Deposit Details' : 'Send Enquiry';
    }
    var intent = new URLSearchParams(window.location.search).get('intent');
    var intents = {strategy:'Free 15-minute strategy call','deposit-essential':'Deposit request — The Essential Edit','deposit-signature':'Deposit request — The Signature Edit','deposit-bespoke':'Deposit request — The Bespoke Edit'};
    if (Object.prototype.hasOwnProperty.call(intents,intent)) projectType.value=intents[intent];
    updateCallFields();
    projectType.addEventListener('change', updateCallFields);
    document.querySelectorAll('[data-project]').forEach(function (link) {
      link.addEventListener('click', function () {
        projectType.value = link.getAttribute('data-project');
        updateCallFields();
      });
    });
  }

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
