/* FAQ: keep one answer open at a time. */
document.querySelectorAll('.gz-faq').forEach(function (d) {
  d.addEventListener('toggle', function () {
    if (!d.open) return;
    document.querySelectorAll('.gz-faq').forEach(function (o) { if (o !== d) o.open = false; });
  });
});
