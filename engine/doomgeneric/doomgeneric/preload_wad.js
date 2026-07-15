// ClaudeDoom: bring-your-own-WAD support (Task 6).
//
// Wired in via `--pre-js` in Makefile.emscripten, so this runs inside the
// generated doomgeneric.js, after the page's inline script has already
// created `Module` (see dist/index.html) but before the Emscripten runtime
// starts (before FS is torn down / main() is called).
//
// Default behavior (no `?wad=` query param) is untouched: we return early,
// Module.arguments stays unset, and doom1.wad — a renamed freedoom1.wad
// baked into doomgeneric.data at build time via --preload-file — is what
// D_FindIWAD() finds by scanning known IWAD names in the cwd, exactly as
// before this patch existed.
//
// With `?wad=<name>`, we:
//   1. Sanitize <name> to a bare filename (no `/`, `\`, or `..`) so the
//      fetch below can't escape the `wads/` directory served alongside
//      this page.
//   2. Fetch `wads/<name>` (same-origin, relative to dist/) into MEMFS
//      before main() runs, via the canonical FS.createPreloadedFile
//      pre-run hook.
//   3. Point argv at it with `-iwad <name>`, which d_iwad.c's
//      D_FindIWAD() honors via M_CheckParmWithArgs("-iwad", 1) in
//      preference to its normal IWAD search.
//
// A missing/unfetchable WAD fails loudly (console error + alert) rather
// than silently falling back to the baked-in default.
(function () {
  var rawWad = new URLSearchParams(location.search).get('wad');
  if (!rawWad) {
    return;
  }

  if (rawWad.indexOf('/') !== -1 || rawWad.indexOf('\\') !== -1 || rawWad.indexOf('..') !== -1) {
    var msg = '[ClaudeDoom] Rejected wad parameter (must be a bare filename, no path separators): ' + rawWad;
    console.error(msg);
    alert(msg);
    return;
  }

  var wad = rawWad;

  Module['arguments'] = ['-iwad', wad];

  Module['preRun'] = Module['preRun'] || [];
  Module['preRun'].push(function () {
    FS.createPreloadedFile(
      '/',
      wad,
      'wads/' + wad,
      true,
      false,
      function () {
        console.log('[ClaudeDoom] Loaded WAD from wads/' + wad);
      },
      function () {
        var msg = '[ClaudeDoom] Failed to load WAD "wads/' + wad + '" (fetch failed or 404). ' +
          'Make sure the file exists in dist/wads/.';
        console.error(msg);
        alert(msg);
      }
    );
  });
})();
