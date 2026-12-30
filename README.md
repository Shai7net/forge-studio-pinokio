# Forge Studio for Pinokio

A 1-click launcher for [Forge Studio](https://github.com/Shai7net/forge-studio): an AI creative studio built on
Stable Diffusion WebUI Forge for one PC with an 8 GB NVIDIA card (FLUX 3, FIBO 2.0, Ideogram 4.6, SDXL / SD 1.5, Wan 2.2, LTX 2.3 and MiniMax-H3 video,
AnimateDiff, Deforum, Simulation 360, Time Strata, Characters, a timeline video editor and a prompt writer for any
language).

**Windows 10/11 or Linux, and an NVIDIA card with 8 GB or more** (like Forge Studio itself). RTX 50 cards
(Blackwell) need driver 580 or newer.

## What's new (0.1.21)

- **Video Studio → Replace video → A new place** (MiniMax-H3): the place is drawn sharp at the finished size, keeps the
  light and colours of your picture, and at night its lamps fall on the people.
- A file you deleted no longer stays in the **Recent** bar as a broken picture, and a picture sent to **Extras** opens
  where you can use it.
- New installations download 150 MB less.

Press **Update** to get it.

## 0.1.20

- Before this release every tab's main button was run in a fresh installation's default settings. What that found is
  fixed: **Send to Cleaner** under a picture did nothing, **Wildcards Manager** appeared twice in the top bar, and the
  3D OpenPose editor left an error in the browser console on every tab switch.
- **Image Browser** is updated to its author's latest version (AVIF pictures, faster large folders).
- **Slow internet lines**: installing and updating wait up to 5 minutes for a package that stands
  still, instead of 30 seconds, and Pinokio no longer stops over a package Forge Studio can do without. If it still
  stops, press **Update** again: what has already come down is kept.
- **Start without a model**: with no model on the disk yet, **Start** stopped before Forge Studio opened. Now it opens, and
  **⬇ Models** at the top of the page downloads the first one.

## 0.1.19

- **Fixed:** in Characters, *Create the character sheet* stopped before drawing whenever **Drawn views** was chosen
  (the default), with *TypeError: unhashable type: 'dict'*. Thanks to Arkinou for the report.

## 0.1.18

- **Fixed:** when a PC could not reach NVIDIA's own server (pypi.nvidia.com), the whole installation stopped on its RTX
  video upscaler. Now everything else installs, and a later **Update** adds the upscaler.
- **Fixed:** in Video Studio, a finished video was lost to *Access is denied* when another program (an antivirus, a
  preview) was reading it at that moment.

## 0.1.17

- **⬇ Models** (new button beside the checkpoint): download the models from inside the interface, with progress, Stop and
  Go on, and a queue. One field for the Hugging Face token that FLUX 3 and Ideogram 4.6 need. FIBO 2.0 and Ideogram 4.6
  get their engine in the same press.
- **Video Studio → Replace video** (new tab): replace a character (up to four people), the environment, or an object you
  paint over, in a video you filmed. Characters and environments work with Wan 2.2 or MiniMax-H3, objects with MiniMax-H3.
- **Characters → Drawn views**: the character is drawn again at full size in every pose you choose.
- MiniMax-H3 videos in 8 or 4 steps instead of 20, and much faster enlarging on RTX cards.
- MiniMax-H3's license does not cover the EU, the UK, South Korea and the USA. Wan 2.2 has no such limit.

Press **Update** to get it all. [The full list](https://github.com/Shai7net/forge-studio/releases/tag/v0.1.17).

## 0.1.16

- **Fixed:** Characters and the 🌐 prompt writer stopped on a new installation with *FileNotFoundError:
  llama-server.log*. Press **Update** to get it.
- **Fixed:** the lowest edge of the picture in the editor's viewer, and a pale frame in Infinite Zoom with FLUX 3.

## 0.1.15

- **Fixed:** MiniMax-H3 and LTX videos in Video Studio are saved again. In 0.1.14 they were computed to the end and
  then failed with *No module named 'cv2'*.
- **[Everything in Forge Studio](https://github.com/Shai7net/forge-studio/blob/main/docs/FEATURES.md)**: every
  capability, model and extension on one page, with examples.
- MiniMax-H3's license does not cover the EU, the UK, South Korea and the USA. LTX 2.3 and Wan 2.2 are the other
  video engines.

## 0.1.14

- **Ideogram 4.6 Dev** (new model): the strongest here at drawing text, Hebrew too. Write in any language and press
  🌐: it becomes Ideogram's own JSON caption. Up to five reference pictures, LoRAs from the gallery.
- **Video Studio → Replace the environment** (new tab): the filmed people stay, the place around them is redrawn from
  a sentence.
- **Characters**: FLUX 3 Klein or Ideogram 4.6 draws the sheet. Every pose comes out in HD on its own, and the arrows
  go through them. A frog with the percent, and Stop.
- **Translation strength** under every 🌐, from a dry literal translation for edits to a creative prompt.
- Linux / macOS: the output folders are fixed. Press **Update** to get it all.

## 0.1.13

- **RTX 50 cards** work now: the installer recognises them and installs PyTorch 2.9.1 with CUDA 12.8 (no xformers),
  and FaceFusion gets ONNX Runtime 1.32 with kernels for them. Press **Update** to get it.
- **Linux** (new, still young): Pinokio uses Forge Studio's own `install.sh` / `forge-studio.sh` there.
- **Characters**: reference pictures from several folders at once.
- **Models**: the recommended SD 1.5 checkpoint is now **CyberRealistic**, in place of DreamShaper 8.

## 0.1.12

- **🎙 Dialogue** (new tab): the talking shots of a scene as rows - a face and words (a voice is made), your recording
  or your own face acting the line; the lip engine is picked for the face; **Generate all** joins the scene.
- **👥 Multi-dialogue**: several people in one shot. The faces are found and coloured; paint each part of speech in
  its person's colour, play the parts with the shot to see they fall right, and each person gets lips on their own
  face only.
- **🔗 FRAME TO FRAME** in the editor: join two shots into one continuous shot from any shot, however you cut them, with
  any installed video model (Wan 2.2, LTX 2.3, MiniMax-H3) or AnimateDiff, with or without AI sound.
- Time Strata is easier to use, the result button bar is tidy, and **FaceFusion** is an optional installer part.

## 0.1.11

- **A storyboard for your films** (Characters tab): projects of folders - episodes, scenes, shots - where each shot
  holds its characters and location and what happens in plain words; one press sends it all to Ingredients to Video
  (or Image to Video, FIBO / FLUX 3 native, img2img, Inpaint) with a prompt written for it, the results come back
  into the shot, and the chosen takes go to the editor's timeline in order.
- **Characters**: one main view for the sheet just drawn and the character chosen, with direct sends everywhere.
- **img2img → Expand**: click a shape (9:16, 16:9, 21:9 ...) and Generate; the new area joins without a seam.
- **Drag from Recent anywhere**: any picture or video of the Recent strip goes into any picture or video box.
- **Installer**: choose which tabs to install (the main ones come checked) and accept FLUX 3's license once, with a
  checked token that is kept for later downloads.

## 0.1.10

- **A picture editor inside the video editor**: inpaint and outpaint with Forge's own options (soft inpainting
  included) and HakuImg's colour, curve, blur, sketch, pixel art, glow and lens effects with a live preview.
- **Right-click a picture → a video** with any video model (Wan 2.2, LTX 2.3, MiniMax-H3), and 224 transitions and
  28 effects on the timeline.
- **New tabs**: HakuImg and a 3D OpenPose editor whose poses go straight into ControlNet units.
- **A tidier, faster interface**: the checkpoint above Generate, a LoRA gallery beside the styles, a Recent strip
  with a zoomable viewer, a friendlier Video Studio, and a page ready in about half the time.

## 0.1.9

- **One click for a video model**: in Video Studio → Models, choose a model and press *Download and set up this
  model*. Its files download and its engine is set up in the same click (MiniMax-H3 builds FIBO 2.0's engine first
  when it is missing).
- **Fast downloads**: Forge Studio now brings aria2c, so big model files come in 8 connections at once and resume
  where they stopped.

Already installed? Press **Update** in Pinokio. All changes: [releases](https://github.com/Shai7net/forge-studio/releases).

## See it

**[▶ The Frog Who Lit the Moon](https://github.com/Shai7net/forge-studio-pinokio/releases/tag/frog-film)** (3:08): the first half shows how each shot is made in the real tabs, and the
second half is the finished film.

| | |
|---|---|
| <a href="https://github.com/Shai7net/forge-studio-pinokio/releases/tag/frog-film"><img src="media/frog-film.jpg" alt="The frog wizard holds the moon"></a> | <a href="media/frog-film-explained.jpg"><img src="media/frog-film-explained.jpg" alt="The twelve steps from one sentence to the film" width="260"></a><br><sub>Twelve steps, from one sentence to the film</sub> |

<table>
<tr>
<td width="30%" align="center"><a href="media/forge-studio-film.mp4"><img src="media/film-poster.jpg" alt="Forge Studio film" width="240"></a><br><a href="media/forge-studio-film.mp4"><b>▶ The film (23 s)</b></a><br><sub>Every shot, and the music, made in Forge Studio</sub></td>
<td><a href="media/forge-studio.png"><img src="media/forge-studio.png" alt="Forge Studio: the timeline video editor"></a><br><sub><b>Forge Studio</b>: the timeline video editor, with 224 transitions and 28 effects</sub></td>
</tr>
</table>

| | |
|---|---|
| <a href="media/txt2img.png"><img src="media/txt2img.png" alt="txt2img: the checkpoint above Generate, the Recent strip and the timeline bar"></a><br><sub><b>txt2img</b>: the checkpoint above Generate, the Recent strip, the timeline under the result</sub> | <a href="media/video-studio.png"><img src="media/video-studio.png" alt="Video Studio, Text to Video"></a><br><sub><b>Video Studio</b>: Wan 2.2, LTX 2.3 and MiniMax-H3 video</sub> |
| <a href="media/image-workspace.jpg"><img src="media/image-workspace.jpg" alt="The image workspace with HakuImg's effects"></a><br><sub><b>Image workspace</b>: layers, AI tools, inpaint and HakuImg's effects</sub> | <a href="media/3d-openpose.jpg"><img src="media/3d-openpose.jpg" alt="The 3D OpenPose editor"></a><br><sub><b>3D OpenPose editor</b>: pose a figure, send it to ControlNet</sub> |

## Use

- **Install**: choose which models to download (recommended, minimal, video, all, or none). The launcher clones
  Forge Studio into `app/` and runs its own installer without questions; the installer brings its own Python 3.10,
  git, uv, ffmpeg and llama.cpp into `app/system` and changes nothing system-wide. About 15 GB plus the models.
- **Start**: runs the server on a free port; **Open Web UI** opens it.
- **Download models**: more models later, also from **⬇ Models** inside the interface (a preset or groups such as `sd15,animatediff,controlnet,video,flux3`, see
  `app/installer/models.json`), with an optional Hugging Face token for gated models (FLUX 3 Klein).
- **Update**: this launcher and Forge Studio (its installer runs again with no new models and keeps your settings,
  models and data).
- **Reset**: deletes `app/` (models and outputs too).

Choices made here: the server gets `--port` from Pinokio because several Forge Studio tabs call the server at its
own port; `SD_WEBUI_RESTARTING=1` keeps Forge from opening a browser of its own.

## API

Forge Studio runs with `--api` (Stable Diffusion WebUI's API). Replace the port with the one Pinokio shows.

```bash
curl -s -X POST http://127.0.0.1:7860/sdapi/v1/txt2img -H "Content-Type: application/json" -d "{\"prompt\": \"a red teapot, product photo\", \"steps\": 20}"
```

```python
import base64, requests
r = requests.post("http://127.0.0.1:7860/sdapi/v1/txt2img", json={"prompt": "a red teapot, product photo", "steps": 20})
open("out.png", "wb").write(base64.b64decode(r.json()["images"][0]))
```

```javascript
const r = await fetch("http://127.0.0.1:7860/sdapi/v1/txt2img", { method: "POST", headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ prompt: "a red teapot, product photo", steps: 20 }) });
const { images } = await r.json();
```

Each tab has its own routes too (`/forge-studio/*`, `/translator/write`, `/ui-skins/*` ...): see the READMEs inside
`app/forge/webui/extensions/`.

Forge Studio is free and open source. If it is useful to you, you can [sponsor its work](https://github.com/sponsors/Shai7net).
