# CodeAlpha_MusicPlayer

A polished, responsive music player built with HTML, CSS, and vanilla JavaScript. No frameworks or build step are needed. The app plays nine original, locally generated audio previews and uses locally stored SVG artwork.

## Run it in VS Code

1. Open the `CodeAlpha_MusicPlayer` folder in Visual Studio Code.
2. Install the **Live Server** extension if it is not already installed.
3. In Explorer, right-click `index.html` and choose **Open with Live Server**.
4. Press **Play now** or select a song in the playlist. Audio playback starts after a user action, as required by modern browsers.

You can also serve the folder with any static web server. Opening `index.html` directly may work, but Live Server avoids browser restrictions around local media and provides automatic refresh.

## Features

- Play, pause, stop, previous, next, and automatic next-track playback.
- Repeat off, repeat all, and repeat one modes; shuffle mode.
- Live progress, elapsed and total time, and seeking.
- Volume slider, mute, and unmute.
- Search by song, artist, or album.
- Responsive playlist with current-track highlighting and local album art.
- Keyboard controls: **Space** play/pause, **N** next, **P** previous, **M** mute, **←/→** seek five seconds, and **/** focus search.
- Clear feedback for audio loading and playback errors.

## Project files

```text
CodeAlpha_MusicPlayer/
├── index.html
├── style.css
├── script.js
└── assets/
    ├── images/
    │   ├── cover1.svg
    │   ├── cover2.svg
    │   ├── cover3.svg
    │   └── cover4.svg ... cover9.svg
    └── music/
        ├── song1.wav
        ├── song2.wav
        ├── song3.wav
        ├── song4.wav ... song8.wav
        └── song9.wav
```

The nine audio previews are short original synthesized compositions created for this demo. They are stored locally, so the player does not depend on third-party audio hosting. The Google Fonts link is an optional typography enhancement; system fallbacks are provided.

## Beginner's guide: how the code works

### 1. `index.html` — the structure

HTML creates the page landmarks: the sidebar, featured track, searchable playlist, and fixed playback bar. Buttons and sliders have accessible names, and the `<audio>` element is the browser's audio engine. The markup also links the stylesheet and JavaScript.

### 2. `style.css` — the look and feel

CSS defines the dark color palette, typography, artwork layout, hover states, and subtle motion. Grid and flexbox arrange the controls. Media queries adapt the sidebar, playlist, and player for smaller screens, while a reduced-motion rule respects the visitor's accessibility preference.

### 3. `script.js` — the behavior

- The `songs` array is the playlist data: each item has a title, artist, album, artwork path, and local audio path.
- `renderPlaylist()` creates the visible song rows and filters them from the search field.
- `loadSong()` switches the audio source and updates the featured card, playlist highlight, and player bar.
- `audio.play()` and the audio element events (`timeupdate`, `loadedmetadata`, `ended`, and `error`) connect the controls to actual playback.
- The progress range maps its 0–1000 slider value to a position in the track. The volume range maps directly to `audio.volume`.
- Shuffle and repeat are small state variables. The `ended` event uses them to choose whether to repeat or move on.
- A keyboard listener adds shortcuts, while ignoring keystrokes typed into form fields.

To add tracks, put the audio and cover files in the matching `assets` folders, then add a song object to the `songs` array near the top of `script.js`.

## Upload to GitHub

1. Create a repository named **CodeAlpha_MusicPlayer** on GitHub. Do not initialize it with another README if you already have this one.
2. Open the project folder in VS Code, then open **Terminal → New Terminal**.
3. Run the following commands from the project folder:

   ```bash
   git init
   git add index.html style.css script.js README.md assets
   git commit -m "Build modern interactive music player"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/CodeAlpha_MusicPlayer.git
   git push -u origin main
   ```

4. Replace `YOUR-USERNAME` with your GitHub username. If Git asks you to authenticate, follow its browser sign-in prompt.

## LinkedIn video demonstration checklist

- [ ] Show the project name and the desktop layout.
- [ ] Play, pause, stop, and switch between songs.
- [ ] Show the current time, duration, and seeking on the progress bar.
- [ ] Adjust the volume and demonstrate mute/unmute.
- [ ] Search for a track and select it from the playlist.
- [ ] Demonstrate shuffle, repeat-all, and repeat-one modes.
- [ ] Show the mobile layout using browser responsive/device preview.
- [ ] Mention that the app is built with HTML, CSS, vanilla JavaScript, and local audio.
- [ ] Keep the capture focused, use a quiet recording environment, and add captions if possible.
