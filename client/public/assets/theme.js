/* Runs before the page paints so there is no flash of the wrong theme.
   Uses the visitor's saved choice, otherwise their system setting. */
(function () {
  var d;
  try { var s = localStorage.getItem('7md-theme'); d = s ? s === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; }
  catch (e) { d = false; }
  document.documentElement.setAttribute('data-theme', d ? 'dark' : 'light');
})();
