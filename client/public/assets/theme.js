/* Runs before the page paints so there is no flash of the wrong theme.
   Uses the visitor's saved choice, otherwise their system setting.
   Also marks a visit that has already seen the loading screen, so it shows only once per browser session. */
(function () {
  var d;
  try { var s = localStorage.getItem('7md-theme'); d = s ? s === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; }
  catch (e) { d = false; }
  document.documentElement.setAttribute('data-theme', d ? 'dark' : 'light');
  try { if (sessionStorage.getItem('7md-booted')) document.documentElement.classList.add('booted'); } catch (e) {}
})();
