# Tampermonkey Scripts

A collection of custom Tampermonkey userscripts designed to enhance and streamline everyday web workflows.

## 📜 Scripts Collection

| Script Name | Description | Source Code | Screenshot |
| :--- | :--- | :--- | :--- |
| **ChatGPT Link Cleaner** | **[DEPRECATED - ChatGPT has removed the annoying link interceptor modal]** Replace ChatGPT citations with plain target=_blank links while preserving all surrounding content and Markdown structure. | [Install / Raw](https://raw.githubusercontent.com/Mugane/tampermonkey/main/scripts/chatgpt-link-cleaner.user.js) | — |
| **ChatGPT Remove utm_source** | Remove the `utm_source=chatgpt` url parameter in ChatGPT citations and links (keep original urls). | [Install / Raw](https://raw.githubusercontent.com/Mugane/tampermonkey/main/scripts/chatgpt-remove-utm_source.user.js) | — |
| **Portainer Template URL History** | Adds a persistent URL history dropdown to Portainer's Template URL field. | [Install / Raw](https://raw.githubusercontent.com/Mugane/tampermonkey/main/scripts/portainer-template-url-history.user.js) | [Preview](./screenshots/portainer-template-url-history.png) |
| **Portainer Navigation Scrollup** | Resets scroll position after Portainer navigation so the new view starts at the top instead of retaining the previous view's scroll position. | [Install / Raw](https://raw.githubusercontent.com/Mugane/tampermonkey/main/scripts/portainer-navigation-scrollup.user.js) | [Issue](https://github.com/portainer/portainer/issues/13371) |

*(Note: More scripts may be added to this repository over time. Feel free to check back or contribute!)*

## 📝 To-do list

Here are the scripts that are in the pipeline (but not yet implemented). If you want to influence priority, start an issue with the relevant request (or your own):

### Features:

- Portainer: Smart port selector - when a new container template is loaded, if there are port fields, check that the default value(s) are not already in use and if so, highlight the conflict potential and suggest ports that are NOT in use.
- Portainer: Browse function for path inputs - select folders from the host machine using the native browser GUI, instead of having to type full paths.
- Portainer: Template memory dropdown selector like the one for the template url in settings, but for all text fields so you don't have to retype local paths.

### Updates & Fixes:
- Portainer: have a way to delete entries from the saved dropdown list (e.g. when a bad entry is used)
