# Ascend Coaching Centre (demo website)

A demo website for an example coaching centre, built with plain HTML, CSS and JavaScript.
The animations use GSAP. There is no build step and nothing to install.
The phone number (+91 70668 73498, a demo number) and email (shahidfirdous113@gmail.com) are set. The address is still a placeholder.

## Open it
- **Quick look:** double-click `index.html`.
- **While you edit:** install the **Live Server** extension. VS Code suggests it when you open this folder.
  Then right-click `index.html` and choose **Open with Live Server**. The page reloads every time you save.

## What is where
| File | What it holds |
|---|---|
| `index.html` | The page content: all the text, the sections and the Sensei drawing |
| `css/style.css` | Colours, layout and the CSS animations |
| `css/fonts.css` | The Teko and Rajdhani fonts, built in so the site works offline. Don't edit this file. |
| `js/main.js` | The site's own code: the lobby, the cube, the timetable and all the GSAP scroll animations |
| `js/gsap/` | The GSAP 3.15.1 library (free, from gsap.com). Don't edit these files. |

## Put in your real details
Press **Ctrl+Shift+F** (Mac: Cmd+Shift+F) to search the whole project. Search for these and change each result:
- `00000` for the phone number. This also finds the call link (`tel:+910000000000`).
- `example.com` for the email. This also finds the email link (`mailto:`).
- `Your City` for the address and the map label.

## Put it online (AWS Amplify)
1. Inside this folder, select `index.html`, `css` and `js`, and zip them.
   `index.html` must be at the top level of the zip, not inside another folder.
2. In the AWS Amplify console, choose **Create new app**, then **Deploy without Git**, and drag in the zip.
