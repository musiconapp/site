// Dropbox's return page, /auth/dropbox/ (src/router.ts › DROPBOX_RETURN_PAGE). A redirect URI
// can't hold a `#`, so Dropbox sends the browser here with ?code&state, or ?error, and this hands
// them on to the app's route, in place of this page in history.
location.replace('/my/#/auth/dropbox' + location.search);
