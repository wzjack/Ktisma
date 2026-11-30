// Ktisma Capital Group: small things every page needs.
// Loaded on all pages. Keeps the footer copyright year current.

(function () {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
