// More models later: the same lists as during install (installer\models.json), downloaded by Forge Studio's installer.
module.exports = {
  run: [
    {
      method: "input",
      params: {
        title: "Download models",
        description: "minimal, recommended, video, all, or groups separated by commas (for example: sd15,animatediff,controlnet,video,flux3). The groups are listed in app/installer/models.json.",
        form: [{
          key: "models",
          title: "Models",
          default: "video"
        }, {
          type: "password",
          key: "hf",
          title: "Hugging Face token (optional, for gated models such as FLUX 3 Klein)",
          placeholder: "hf_..."
        }]
      }
    },
    {
      // kept for the next step(s): `input` is only the previous step's result
      method: "local.set",
      params: { models: "{{input.models}}", hf: "{{input.hf}}" }
    },
    {
      when: "{{platform === 'win32'}}",
      method: "shell.run",
      params: {
        path: "app",
        message: "call installer\\env.bat && powershell -NoProfile -ExecutionPolicy Bypass -File installer\\install.ps1 -ModelsOnly -Yes -Models {{local.models}}{{local.hf ? ' -HfToken ' + local.hf : ''}}"
      }
    },
    {
      when: "{{platform !== 'win32'}}",
      method: "shell.run",
      params: {
        path: "app",
        message: "bash installer/install.sh --models-only --yes --models {{local.models}}{{local.hf ? ' --hf-token ' + local.hf : ''}}"
      }
    }
  ]
}
