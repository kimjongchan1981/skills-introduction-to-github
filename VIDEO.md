# Course intro video

A [Remotion](https://www.remotion.dev/) composition that animates the four steps
of this course: create a branch, commit a file, open a pull request, merge it.

## Commands

```bash
npm install
npm run studio     # interactive editor at http://localhost:3000
npm run render     # writes out/course-intro.mp4
npm run typecheck
```

`CourseIntro` is 1920×1080 at 30fps, 480 frames (16s). The composition lives in
`src/CourseIntro.tsx`; timing for the three sections is set by the `<Sequence>`
blocks at the bottom of that file.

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
