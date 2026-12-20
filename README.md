# Backdrop wallpaper studio

Backdrop is a wallpaper studio in one web page. It has 160 designs and 175 palettes. The page draws
each wallpaper on your device with mathematics. It uses no photographs and no network connection.

Open it at <https://wptk.github.io/backdrop_maker/>.

Select a design. Change its palette, its settings and its seed. Then export a PNG file at the size
of your screen.

This repository is a fork of [seligman/backdrop_maker](https://github.com/seligman/backdrop_maker).
The author of that repository made the studio, the drawing engine and the first 86 designs. The
changes in this fork are in the list below.

## Screenshots

The gallery shows all the designs.

![The gallery with six designs](docs/gallery.jpg)

The editor shows one design. The palette menu shows each palette as a bar of five colours.

![The editor with the palette menu open](docs/palette-menu.jpg)

On a phone, the frame on the preview shows the part of the picture that the export keeps. After an
export, the picture appears in a sheet.

| The editor on a phone | The export sheet |
|---|---|
| ![The editor on a phone, with the crop frame on the preview](docs/phone-editor.jpg) | ![The export sheet with the finished picture](docs/phone-export.jpg) |

## Differences from the original

### Designs

- There are 160 designs. The original has 86.
- The 74 added designs are scenes, traditional patterns, natural patterns, fractals, geometry and mathematical pictures.
- The New filter in the gallery shows the 74 added designs.

### Export

- You can move the crop frame on the preview. The export keeps the part of the picture that is in the frame.
- On a phone, the finished picture appears in a sheet. Touch and hold the picture to save it to Photos.
- On a phone, the Export and Save buttons stay at the bottom of the screen.
- One export can write the same wallpaper at many sizes.

### Palettes

- There are 175 palettes. The original has 78.
- The 97 added palettes come from [WPTK/ADSBx-Altitude-Colors](https://github.com/WPTK/ADSBx-Altitude-Colors).
- The palette menu has 11 groups. Each palette is a bar of five colours.
- The menu stays open after you select a palette. Thus you can try many palettes quickly.
- You can save your own palettes with a name.

### Editor

- Randomize has two locks. One lock keeps the palette. The other lock keeps the settings.
- The expanded view shows the cropped picture at full screen size.
- On a phone, the palette menu opens below the preview.

### Memory

- Your changes to a design stay after you load the page again.
- The address of the page contains the full variation. A bookmark or a shared link opens the same picture.
- You can write your saved variations to a file. You can also read them from a file.

### Gallery

- On a phone, the gallery has two columns.

### Speed and corrections

- Large exports are approximately 9% faster. Each picture is the same as before.
- The designs draw correctly in a browser that has no `OffscreenCanvas`.
- If one drawing fails in a worker, only that drawing uses the slow path.
- Export releases its memory immediately after the file is ready.

### Hosting

- A Docker image builds the page and serves it with Caddy.
- GitHub Actions builds the page and publishes it on GitHub Pages after each change.

## Licence for the font

The page contains the DM Sans font, Copyright 2014 The DM Sans Project Authors. The font has the
SIL Open Font License 1.1. The licence text is in `src/fonts/OFL.txt` and at the end of the built page.
