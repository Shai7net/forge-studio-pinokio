// The launcher, then Forge Studio itself: the newest code, and its installer again with no new models (it keeps
// settings, models and every tab's data, and only adds what changed). Same as the project's update.bat, without its pause.

// For slow and crowded internet lines: wait up to 5 minutes for a package that stands still (uv's own limit is 30
// seconds), try again more often, and fetch fewer at once. What has already come down is kept for the next try.
const env = { UV_HTTP_TIMEOUT: "300", UV_HTTP_RETRIES: "5", UV_CONCURRENT_DOWNLOADS: "8" }
// Pinokio stops a script at the word "error:". uv writes it also about a package the installer can go on without, so
// the small-letter one is left to the installer; its own "ERROR:" (and Python's "Error:") still stops here.
const on = [{ event: "/error:/", break: false }]

module.exports = {
  run: [{
    method: "shell.run",
    params: {
      message: "git pull"
    }
  }, {
    when: "{{platform === 'win32'}}",
    method: "shell.run",
    params: {
      path: "app",
      message: "call installer\\env.bat && git pull --ff-only"
    }
  }, {
    when: "{{platform === 'win32'}}",
    method: "shell.run",
    params: {
      path: "app",
      env,
      message: "powershell -NoProfile -ExecutionPolicy Bypass -File installer\\install.ps1 -Yes -NoShortcut -Models none",
      on
    }
  }, {
    when: "{{platform !== 'win32'}}",
    method: "shell.run",
    params: {
      path: "app",
      message: "git pull --ff-only"
    }
  }, {
    when: "{{platform !== 'win32'}}",
    method: "shell.run",
    params: {
      path: "app",
      env,
      message: "bash installer/install.sh --yes --no-shortcut --models none",
      on
    }
  }]
}
