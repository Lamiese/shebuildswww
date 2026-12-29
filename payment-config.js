/* PUBLIC configuration — only use Stripe-hosted Payment Link URLs, never API keys.
   Keep mode: "disabled" until the correct Stripe account, terms and payment links are verified.
   See START_HERE.txt in the delivery archive.
*/
window.SHE_BUILDS_PAYMENTS = Object.freeze({
  mode: "disabled", // "disabled", "test", or "live"
  projectTermsUrl: "", // approved, published terms URL; required for checkout
  links: Object.freeze({
    essential: "", // live GBP 247.50 deposit
    signature: "", // live GBP 497.50 deposit
    bespoke: ""    // live GBP 997.50 deposit
  })
});
