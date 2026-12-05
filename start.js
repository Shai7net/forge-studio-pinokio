module.exports = {
  daemon: true,
  // Each platform's step is followed by its own local.set, so `input.event` always comes from the step that ran.
  run: [{
    when: "{{platform === 'win32'}}",
    method: "shell.run",
    params: {
      path: "app",
      env: {
        SD_WEBUI_RESTARTING: 1,          // Forge does not open a browser of its own: Pinokio opens it
        TOKENIZERS_PARALLELISM: "false"
      },
      // the project's own environment (its git, uv, ffmpeg, llama.cpp first on PATH), then its launch options (--api);
      // the port is passed because several tabs call the server at its own port
      message: "call installer\\env.bat && cd forge\\webui && webui-user.bat --port {{port}}",
      on: [{
        event: "/(http:\\/\\/[0-9.:]+)/",
        done: true
      }]
    }
  }, {
    when: "{{platform === 'win32'}}",
    method: "local.set",
    params: {
      url: "{{input.event[1]}}"
    }
  }, {
    when: "{{platform !== 'win32'}}",
    method: "shell.run",
    params: {
      path: "app",
      env: {
        SD_WEBUI_RESTARTING: 1,          // Forge does not open a window of its own: Pinokio opens it
        TOKENIZERS_PARALLELISM: "false"
      },
      // Linux: the project's launcher (its tools first on PATH, --api) at Pinokio's port
      message: "bash forge-studio.sh --port {{port}}",
      on: [{
        event: "/(http:\\/\\/[0-9.:]+)/",
        done: true
      }]
    }
  }, {
    when: "{{platform !== 'win32'}}",
    method: "local.set",
    params: {
      url: "{{input.event[1]}}"
    }
  }]
}
