/* Fills the thank-you page with the details saved by the form (js/form.js). */
(function () {
  var b = {};
  try { b = JSON.parse(localStorage.getItem('gzBooking') || '{}') || {}; } catch (e) {}
  var name = (b.name || 'there').trim();
  var values = {
    first: name.split(/\s+/)[0],
    company: b.company || 'your company',
    plan: b.plan ? b.plan + ' (£' + b.monthly_fee + '/month)' : 'Local Roofing Brand System (£300/month)',
    when: b.when || 'your booked time',
    mobile: b.mobile || 'the number you gave us',
    whatsapp: b.whatsapp || 'your WhatsApp'
  };
  document.querySelectorAll('[data-field]').forEach(function (el) {
    var k = el.getAttribute('data-field');
    if (values[k] !== undefined) el.textContent = values[k];
  });
})();
