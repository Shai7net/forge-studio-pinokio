// For slow and crowded internet lines: wait up to 5 minutes for a package that stands still (uv's own limit is 30
// seconds), try again more often, and fetch fewer at once. What has already come down is kept for the next try.
const env = { UV_HTTP_TIMEOUT: "300", UV_HTTP_RETRIES: "5", UV_CONCURRENT_DOWNLOADS: "8" }
// Pinokio stops a script at the word "error:". uv writes it also about a package the installer can go on without, so
// the small-letter one is left to the installer; its own "ERROR:" (and Python's "Error:") still stops here.
const on = [{ event: "/error:/", break: false }]

module.exports = {
  requires: { bundle: "ai" },
  run: [
    {
      // (skipped when the choice comes as an argument: pterm start install.js -- --models=none)
      when: "{{!args.models}}",
      method: "input",
      params: {
        title: "Forge Studio models",
        description: "Which models to download now. recommended = SD 1.5 + SDXL, LCM, AnimateDiff, ControlNet (about 12 GB). video = Wan 2.2 (about 40 GB). all = everything (about 92 GB). More later: Download models.",
        form: [{
          type: "select",
          key: "models",
          title: "Models",
          default: "recommended",
          items: [
            { text: "recommended", value: "recommended" },
            { text: "minimal", value: "minimal" },
            { text: "video", value: "video" },
            { text: "all", value: "all" },
            { text: "none", value: "none" }
          ]
        }]
      }
    },
    { method: "local.set", params: { models: "{{args.models || input.models}}" } },
    {
      when: "{{!exists('app')}}",
      method: "shell.run",
      params: { message: "git clone https://github.com/Shai7net/forge-studio app" }
    },
    {
      when: "{{platform === 'win32'}}",
      method: "shell.run",
      // the installer itself (install.bat only adds a closing pause for people who double-click it)
      params: { path: "app", env, on, message: "powershell -NoProfile -ExecutionPolicy Bypass -File installer\\install.ps1 -Yes -NoShortcut -Models {{local.models}}" }
    },
    {
      when: "{{platform !== 'win32'}}",
      method: "shell.run",
      // Linux: the same steps (needs git, curl and a C/C++ compiler: sudo apt install build-essential)
      params: { path: "app", env, on, message: "bash installer/install.sh --yes --no-shortcut --models {{local.models}}" }
    },
    { method: "notify", params: { html: "Forge Studio is installed. Press Start." } }
  ]
}
