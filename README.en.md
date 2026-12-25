# TE Simulator

[简体中文](README.md) · **English**　|　[▶ Try it online](https://paulzheng116.github.io/TE-Simulator/)

## EP-133 K.O. II

Follow the orange prompts to tap out your first beat, arrange a loop into a short track, and export a WAV. All you need is a browser. An EP–133 is optional.

[![First guided lesson, Meet the pads](preview-en.png)](https://paulzheng116.github.io/TE-Simulator/)

## Pocket Operator

[Pocket Operator Practice Simulator](https://paulzheng116.github.io/TE-Simulator/PO.html) · PO-33 K.O!, PO-12 rhythm and PO-32 tonic. Download PO.html for offline practice. Tap SOUND then a pad, toggle WRITE and press Space to play. PO-33 supports local audio imports. Sounds and selected FX are approximations. Reloading clears the session.

| PO-33 K.O! | PO-12 rhythm | PO-32 tonic |
| :---: | :---: | :---: |
| <a href="https://paulzheng116.github.io/TE-Simulator/PO.html#33"><img src="po-33.png" width="220" alt="PO-33 K.O!"></a> | <a href="https://paulzheng116.github.io/TE-Simulator/PO.html#12"><img src="po-12.png" width="220" alt="PO-12 rhythm"></a> | <a href="https://paulzheng116.github.io/TE-Simulator/PO.html#32"><img src="po-32.png" width="220" alt="PO-32 tonic"></a> |

## Quick start

[Open the simulator](https://paulzheng116.github.io/TE-Simulator/) or [download the ZIP](https://github.com/paulzheng116/TE-Simulator/archive/refs/heads/main.zip), extract it, and double-click `EP133.html` to play offline. Desktop Chrome is recommended. Click a pad to enable sound.

Select **EN** in the upper right. You can switch languages mid-lesson without interrupting playback or losing your loop. The browser remembers your choice when local storage is available. Open **Lessons** and follow the orange prompts. Select **On device** for the corresponding hardware steps.

## Practice

- Press **A–D** to switch groups. The number keys, period, and Return play the twelve pads. Space starts or stops playback, **R** records, and **K** toggles KEYS.
- Click RECORD, then PLAY for a four-beat count-in. To enter notes while stopped, click RECORD and tap a pad, or hold **R** while playing.
- Drag knobs vertically or use the scroll wheel. In Free play, edit the selected pad in the 16-step grid on the right. The bottom strip shows the whole loop.
- Free play starts with a copy of your lesson loop. You can load it again later. Clearing notes or loading a demo or lesson loop creates a temporary backup. Switching lessons resets the lesson loop. **Refreshing clears all audio and loops.** Lesson completion is saved locally when possible.
- MIDI input is optional. Only **Connect MIDI** requests permission. Enable note output on your EP–133 first. The app maps Note On events 36–83 to four groups. It sends no MIDI and cannot read device sounds, projects, modes, or function keys.

## Controls and reset

- Open **Controls** to explore all 34 controls on the panel or in the index without changing your beat. Press Esc or exit to resume.
- **Reset beat** clears notes for one pad, one group, or all groups. Restore the latest backup from the same menu. Lesson and Free play loops are independent. Clearing lesson notes returns the prompts to step one.

## Compose and export

![Window Seat arrangement with group switches and bar counts](compose-en.png)

- Open **Compose** to explore Lo-fi, House, Breakbeat, Trap, Dub, Synthwave, Drum & Bass, Boom Bap, Phonk, UK Garage, Reggaeton, Bossa Nova, Techno, Dubstep, Electro, Footwork, Jungle, Rumba, New Wave, Jersey Club, Drill, Amapiano, Afrobeats, or Disco. All 24 tracks are synthesized locally, run for more than 40 seconds and loop without a gap. Select **View the 16-step recipe** to recreate it. **My beat** uses a snapshot of your loop from when you opened Compose.
- Choose an audio file you have permission to use (up to 50 MB). Set a start time and duration in seconds, up to 15 seconds. Preview the clip, save it as a WAV, or assign it to D1 in the arrangement copy. Your original loop stays intact.
- Choose active groups and bar counts for each section. Export a stereo 44.1 kHz, 16-bit PCM WAV with a 1.5-second fade at the end. Save before refreshing.
- The Mac hardware guide covers USB, 3.5 mm and file transfers, scene arrangement, and QuickTime recording. The app cannot automatically capture system audio, read hardware projects, or erase your EP–133.

The [reference library](docs/ep133-arrangement-examples.md) (Chinese) includes guides, performances and drum patterns. Dust Jacket and Night Shift adapt drum patterns from [DannyDesert/EP133-skill](https://github.com/DannyDesert/EP133-skill/blob/main/references/sample-beats.md) ([MIT](beats-license.txt)). UK Garage, Reggaeton, Bossa Nova, Techno, Dubstep, Electro, Footwork, Jungle, Rumba, New Wave and thirteen Pocket Operator examples adapt patterns from [Pocket Operations](https://www.lulu.com/shop/paul-wenzel/pocket-operations/paperback/product-1p7rp7wy.html) by Paul Wenzel ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). Tempo, instruments and song sections were added for the simulator.

## Simulation scope

The browser synthesizes the sounds. Pads 1–3 in group A start with kick, snare, and closed hi-hat. Live recording snaps to a one-bar, 16-step grid in 4/4. KEYS plays chromatically. SAMPLE imports local clips up to 20 MB and 15 seconds. FX provides delay. SHIFT + MAIN makes a temporary loop backup.

This teaching tool does not emulate the full firmware, velocity sensitivity, scenes, project storage, microphone sampling, or every key combination.

Official guides · [Getting started](https://teenage.engineering/guides/ep-133/get-started) / [Modes](https://teenage.engineering/guides/ep-133/modes) / [Button combinations](https://teenage.engineering/guides/ep-133/buttons-and-combos) / [MIDI note map](https://teenage.engineering/guides/ep-133/system)

## Panel artwork

The [panel SVG](https://assets.teenage.engineering/_img/69846a42a435315f2920cfd2_opt.svg) comes from the [official EP–133 guide](https://teenage.engineering/guides/ep-133) and belongs to teenage engineering. Transparent controls and lesson prompts sit over the artwork. The fader moves and the display digits light up. The display tracks group, mode, playback, recording and MIDI connection. Pad hits flash the note icon and the right ring follows the beat. These mappings cover a subset of hardware states.

## Development

The shared [Astryx](https://github.com/meta/astryx) light theme lives in `theme.css` and the product menu in `products.js`. Edit `style.css` for the EP-133 layout. Run `node build.mjs` to rebuild `EP133.html` and update the embedded theme and product menu in `PO.html`.

Hardware references · [Erase](https://teenage.engineering/guides/ep-133/play-and-record) / [USB sampling](https://teenage.engineering/guides/ep-133/how-to) / [EP Sample Tool](https://teenage.engineering/apps/ep-sample-tool) / [Song mode](https://teenage.engineering/guides/ep-133/modes) / [QuickTime](https://support.apple.com/guide/quicktime-player/record-audio-qtpf25d6f827/mac).

## License

The original code is licensed under the [MIT License](LICENSE). This is an unofficial, non-commercial practice tool unaffiliated with teenage engineering. The MIT license excludes teenage engineering’s panel artwork, including copies embedded in HTML and screenshots. Commercial use of that artwork requires written authorization under [their terms](https://teenage.engineering/terms-of-service). The Pocket Operator bodies are SVG redraws based on the hardware. The MIT license does not cover teenage engineering’s product names, logos or designs. Lucide icons retain [their own licenses](icons-license.txt).
