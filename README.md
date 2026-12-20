<div align="center">

# DuskSwitch

**Darken bright pages in Chrome. Keep the dark themes you already like.**

[![Download](https://img.shields.io/badge/Download-Chrome_ZIP-2563eb)](https://github.com/zhaoyizhang-ai/DuskSwitch/releases/latest/download/DuskSwitch-Chrome.zip)
![Chrome 123+](https://img.shields.io/badge/Chrome-123%2B-394150)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-167356)
[![MIT](https://img.shields.io/badge/License-MIT-e97735)](LICENSE)

English · [简体中文](README_CN.md) · [Releases](https://github.com/zhaoyizhang-ai/DuskSwitch/releases)

</div>

DuskSwitch follows your system appearance. When dark mode is on, it checks what the page actually looks like. A white page can turn dark even if it declares `only light`. A site with its own dark theme stays as it is.

**Based on [Adaptive Dark Mode v1.0.4](https://github.com/QuantIntellect/adaptive-dark-mode/tree/v1.0.4) by QuantIntellect**, released under the [MIT license](LICENSE). This independent fork takes inspiration from [Safari’s Adaptive Dark Mode](https://webkit.org/blog/18541/).

<p align="center">
  <img src="docs/light.png" width="48%" alt="The original white page showing tide predictions">
  <img src="docs/dark.png" width="48%" alt="The same page with DuskSwitch, retaining the blue curve and orange marker">
</p>

<p align="center"><em>The same <a href="tests/demo.html">demo page</a> in Chrome, before and after adaptation.</em></p>

## Install in Chrome

1. [Download DuskSwitch-Chrome.zip](https://github.com/zhaoyizhang-ai/DuskSwitch/releases/latest/download/DuskSwitch-Chrome.zip) and extract it into a folder you will keep.
2. Open `chrome://extensions` and enable **Developer mode**.
3. Choose **Load unpacked** and select the folder containing `manifest.json`. If you cloned the repository, select [extension/](extension/).
4. Reload any existing tabs you want to adapt. New tabs work immediately.

To update, replace the files in the same folder, click **Reload** on the DuskSwitch card, then refresh the page. GitHub builds require manual updates. Use one dark mode extension at a time.

## Pick the right setting

<img src="docs/popup.png" align="right" width="256" alt="DuskSwitch toolbar controls">

| What you want | Choose |
| --- | --- |
| Follow the system and keep existing dark themes | **System** + **Auto** |
| Adapt light pages during the day too | **Always dark** |
| Override detection for this host | **Force dark** |
| Leave this host alone | **Original** |
| Stop adaptation everywhere | **Off** |

**Alt + Shift + D** (Mac **⌥ ⇧ D**) switches between Original and Auto for the current hostname. Customize it at `chrome://extensions/shortcuts`.

Choose one of four backgrounds, from charcoal to black. Higher text contrast raises the target from 4.5∶1 to 7∶1. Results depend on the page.

<br clear="right">

## What changed from upstream?

- Automatic adaptation replaces the per-site “Try” prompt. The extension samples rendered backgrounds and visible text, including after client-side navigation.
- A temporary dark surface reduces white flashes at startup. The extension watches dynamic style changes while adaptation is active and restores its hooks on opt-out.
- The English and Simplified Chinese popup puts global controls and exact-host overrides together. The upstream site brightness history cache is removed.

The upstream color model, stylesheet and layout engines, image handling, icons and portions of the tests are reused under MIT. See [NOTICE](NOTICE) for the exact revision. This project is independent of Apple and Google. It does not bundle Safari or Dark Reader code.

## Privacy and limits

DuskSwitch needs access to HTTP and HTTPS pages to inspect and restyle them. It saves preferences and explicit site choices in local Chrome storage. It requests no browsing history permission and has no analytics or developer server. The background worker may re-fetch linked stylesheets or images without credentials. [Privacy details](PRIVACY.md)

System forced colors and global Off take priority. Google Docs and Figma keep their original appearance by default. Chrome internal pages, the Chrome Web Store, built-in PDF viewer and local files are outside the supported scope. Images, charts and custom editors can still have bright areas.

## Development

No build step is needed. Run `node --test tests/unit/*.test.js` with Node.js 20+ for the unit tests. Run `python3 scripts/package.py` with Python 3.9+ to build the Chrome ZIP. The archive includes the extension files, LICENSE and NOTICE.
