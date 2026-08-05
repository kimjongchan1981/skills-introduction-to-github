# Videos

[Remotion](https://www.remotion.dev/) compositions, registered in `src/Root.tsx`.

| Composition   | Source                | Size      | Length          |
| ------------- | --------------------- | --------- | --------------- |
| `CourseIntro` | `src/CourseIntro.tsx` | 1920×1080 | 480 frames (16s) |
| `ColorEngine` | `src/ColorVideo.tsx`  | 1080×1920 | 270 frames (9s)  |

`CourseIntro` animates the four steps of this course: create a branch, commit a
file, open a pull request, merge it. Section timing comes from the `<Sequence>`
blocks at the bottom of the file.

`ColorEngine` is a vertical short-form palette video — palette slides, a fanned
3D card stack, then a luminance bar chart. It uses `<Series>`, so each scene's
duration is set on its own `<Series.Sequence>` and the three must sum to the
composition's `durationInFrames`.

## Narration

`ColorEngine` takes a `narrationFile` prop naming a file in `public/`. It
defaults to `null`, which renders silent. To add the voice-over:

1. Put the audio file in `public/` (e.g. `public/narration.wav`).
2. Set `defaultProps={{narrationFile: 'narration.wav'}}` in `src/Root.tsx`, or
   pass `--props='{"narrationFile":"narration.wav"}'` to `remotion render`.

The scene timing (6s each, 18s total) is paced for this Korean script:

> 네 가지 회색으로 시작합니다. 미드나이트 블랙에서 클라우드 화이트까지.
> 색을 층층이 쌓고 펼치면, 팔레트의 깊이가 드러납니다.
> 밝기를 수치로 비교합니다. 대비가 클수록 화면은 또렷해집니다.

## Commands

```bash
npm install
npm run studio               # interactive editor at http://localhost:3000
npm run render               # writes out/course-intro.mp4
npm run render:color         # writes out/color-engine.mp4
npm run typecheck
```

## Notes

- The command is `remotion studio`. `remotion preview` was the Remotion 3 name
  and no longer exists in v4.
- Rendering needs a Chromium build. Remotion downloads its own Chrome Headless
  Shell on first run; where that download is unavailable, point it at an
  existing binary instead:

  ```bash
  export REMOTION_BROWSER_EXECUTABLE=/path/to/headless_shell
  ```

- TypeScript is pinned to 5.x. Remotion's bundler calls `ts.readConfigFile` off
  the CommonJS export, which TypeScript 7 no longer provides.
