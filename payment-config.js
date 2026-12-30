/* Public Stripe-hosted Payment Links only. Never include secret API keys.
   Clients confirm their individual signed project agreement before checkout. */
window.SHE_BUILDS_PAYMENTS = Object.freeze({
  mode: "live",
  paymentInfoUrl: "/before-you-pay.html",
  links: Object.freeze({
    essential: "https://buy.stripe.com/cNibJ288ZfCX2nB3ye0RG00",
    signature: "https://buy.stripe.com/8x2bJ20GxaiD3rF2ua0RG02",
    bespoke: "https://buy.stripe.com/fZucN69d32Qb3rFc4K0RG01"
  })
});
