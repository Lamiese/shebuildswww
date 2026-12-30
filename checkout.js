(function () {
  'use strict';
  var packages = Object.freeze({
    essential: { name: 'The Essential Edit', total: 49500 },
    signature: { name: 'The Signature Edit', total: 99500 },
    bespoke: { name: 'The Bespoke Edit', total: 199500 }
  });
  var payment = window.SHE_BUILDS_PAYMENTS || {mode:'disabled', links:{}};
  var inputs = document.querySelectorAll('input[name="package"]');
  var summary = document.getElementById('summary-name');
  var button = document.getElementById('checkout-link');
  var terms = document.getElementById('accept-terms');
  var termsWrap = document.getElementById('checkout-terms-wrap');
  var termsLink = document.getElementById('terms-link');
  var status = document.getElementById('checkout-status');
  var note = document.getElementById('payment-note');
  var selected = 'essential', activeUrl = null;
  var gbp = new Intl.NumberFormat('en-GB',{style:'currency',currency:'GBP'});
  function pounds(pence) { return gbp.format(pence / 100); }
  function exactPackage(key) { return Object.prototype.hasOwnProperty.call(packages,key); }
  function validStripeLink(value) {
    if (payment.mode!=='live' && payment.mode!=='test') return null;
    try {
      var url = new URL(value);
      if (url.protocol !== 'https:' || url.hostname !== 'buy.stripe.com' || url.username || url.password || url.port || !/^\/[A-Za-z0-9_]+$/.test(url.pathname) || url.search || url.hash) return null;
      var isTest = url.pathname.indexOf('/test_')===0;
      if ((payment.mode==='test') !== isTest) return null;
      return url.href;
    } catch (_) { return null; }
  }
  function validPaymentInfo(value) {
    if (!value || typeof value!=='string') return null;
    try {
      var u=new URL(value,window.location.origin);
      if (u.protocol!=='https:' && !(u.origin===window.location.origin && u.protocol==='http:')) return null;
      if (u.origin!==window.location.origin || u.username || u.password) return null;
      return u.href;
    } catch (_) { return null; }
  }
  function updateButton() {
    if (!activeUrl) {
      button.href='/?intent=deposit-'+selected+'#contact';
      button.textContent='Request deposit details';
      button.removeAttribute('aria-disabled');
      return;
    }
    var isTest=payment.mode==='test';
    button.textContent=isTest?'Continue to Stripe test checkout':'Pay '+pounds(packages[selected].total/2)+' deposit';
    if (terms.checked) { button.href=activeUrl; button.removeAttribute('aria-disabled'); }
    else { button.removeAttribute('href'); button.setAttribute('aria-disabled','true'); }
  }
  function render(key) {
    if (!exactPackage(key)) key='essential';
    selected=key;
    var item=packages[key], half=item.total/2;
    inputs.forEach(function(input){ input.checked=input.value===key; });
    summary.textContent=item.name;
    document.getElementById('total').textContent=pounds(item.total);
    document.getElementById('deposit').textContent=pounds(half);
    document.getElementById('balance').textContent=pounds(half);
    document.getElementById('due').textContent=pounds(half);
    var termsUrl=validPaymentInfo(payment.paymentInfoUrl);
    activeUrl=termsUrl?validStripeLink((payment.links||{})[key]):null;
    terms.checked=false;
    termsWrap.hidden=!activeUrl;
    if (activeUrl) {
      termsLink.href=termsUrl;
      status.textContent=payment.mode==='test'?'Test checkout only — no real payment.':'Once your project scope and signed agreement are confirmed, pay your deposit securely through Stripe.';
      note.textContent='Payment is processed by LP MARKETING through Stripe. We will check your payment and confirm next steps by email. The remaining 50% is requested separately before launch.';
    } else {
      status.textContent='Online checkout is not open yet. Request your deposit details and we will confirm your project by email.';
      note.textContent='No payment is taken on this page. Your project is confirmed after payment is verified and scope and timing are agreed.';
    }
    updateButton();
  }
  inputs.forEach(function(input){input.addEventListener('change',function(){if(input.checked)render(input.value);});});
  terms.addEventListener('change',updateButton);
  button.addEventListener('click',function(event){if(activeUrl && !terms.checked){event.preventDefault();terms.focus();}});
  var key=new URLSearchParams(window.location.search).get('package');
  render(exactPackage(key)?key:'essential');
})();
