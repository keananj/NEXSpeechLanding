/* NEX landing page: the checkout link. Set checkoutUrl once the store page exists; every element with
   data-buy then points at it. Until then they keep the address written in the HTML. */
export const NEX_CONFIG = { checkoutUrl: '' };

if (NEX_CONFIG.checkoutUrl) {
  document.querySelectorAll('[data-buy]').forEach(a => { a.href = NEX_CONFIG.checkoutUrl; });
}
