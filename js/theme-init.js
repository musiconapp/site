// Runs before first paint (plain <script> in <head>) so the page never flashes the wrong theme.
// An explicit Dark or Light wins; anything else (nothing stored, "System") follows the OS.
// Storage can throw in private modes. Keep in step with src/components/shared/theme.ts.
// The colours come from the page's theme-color <meta>, where it has one (data-dark, data-light).
try
{
    var stored = localStorage.getItem('ms-theme');
    var preferred = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    var theme = stored === 'dark' || stored === 'light' ? stored : preferred;
    document.documentElement.setAttribute('data-theme', theme);
    // The browser tints its own bars with the page colour of the theme on screen.
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta && meta.dataset[theme]) meta.setAttribute('content', meta.dataset[theme]);
}
catch (_)
{
    // Keep the data-theme the page's <html> already sets.
}
