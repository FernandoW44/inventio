// Lightweight JS for Inventio site
document.addEventListener('DOMContentLoaded', function () {
  // Simple cart for products page
  const cart = [];
  const cartList = document.getElementById('cart-list');
  const cartTotal = document.getElementById('cart-total');
  const checkout = document.getElementById('checkout');

  function formatRupiah(num) {
    return 'IDR ' + Number(num).toLocaleString('id-ID');
  }

  function renderCart() {
    if (!cartList) return;
    cartList.innerHTML = '';
    let total = 0;
    cart.forEach((item, idx) => {
      const li = document.createElement('li');
      li.textContent = item.name + ' - ' + formatRupiah(item.price);
      cartList.appendChild(li);
      total += Number(item.price);
    });
    cartTotal.textContent = cart.length ? ('Total: ' + formatRupiah(total)) : 'Cart is empty';
  }

  // Add to cart buttons
  document.querySelectorAll('button[data-product]').forEach(btn => {
    btn.addEventListener('click', function () {
      const name = this.dataset.product;
      const price = Number(this.dataset.price);
      cart.push({name, price});
      renderCart();
      btn.textContent = 'Added';
      setTimeout(() => btn.textContent = 'Add to Cart', 1200);
    });
  });

  // Checkout via email - opens mail client with order summary
  if (checkout) {
    checkout.addEventListener('click', function () {
      if (!cart.length) { alert('Cart is empty'); return; }
      const subject = encodeURIComponent('Inventio Order Request');
      const lines = cart.map(i => i.name + ' - IDR ' + Number(i.price).toLocaleString('id-ID'));
      const body = encodeURIComponent('Hello Inventio team,%0D%0A%0D%0AI would like to request the following items:%0D%0A' + lines.join('%0D%0A') + '%0D%0A%0D%0AThanks.%0D%0A');
      window.location.href = 'mailto:24430100008@dinamika.ac.id?subject=' + subject + '&body=' + body;
    });
  }

  // Contact form handler (contact page)
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      if (!name || !email || !message) {
        alert('Please complete all fields');
        return;
      }
      // Use mailto to send form content
      const subject = encodeURIComponent('Contact from website: ' + name);
      const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\nMessage:\n' + message);
      window.location.href = 'mailto:24430100008@dinamika.ac.id?subject=' + subject + '&body=' + body;
      const result = document.getElementById('contact-result');
      if (result) result.textContent = 'Mail client opened. If nothing happened, send email to 24430100008@dinamika.ac.id';
      contactForm.reset();
    });
  }

  // Simple scroll reveal
  const revealEls = document.querySelectorAll('.hero, .how, .products-page, .testimonials, .cta');
  const onScroll = () => {
    revealEls.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 80) {
        el.classList.add('revealed');
      }
    });
  };
  window.addEventListener('scroll', onScroll);
  onScroll();
});
