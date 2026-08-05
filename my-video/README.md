# my-video

A [Remotion](https://remotion.dev) project scaffolded from the blank template
(`npx create-video --blank`).

## Compositions

| ID | Size | Duration | Description |
| --- | --- | --- | --- |
| `Empty` | 1280x720 | 60 frames (2s) | Blank starter composition |
| `ColorVideo` | 1920x1080 | 270 frames (9s) | Three-scene color study: palette slides, 3D stacked cards, luminance bar chart |

## Commands

Install dependencies:

```console
npm install
```

Start the Remotion Studio:

```console
npm run dev
```

Render a video (writes to `out/ColorVideo.mp4`):

```console
npx remotion render ColorVideo
```

Upgrade Remotion:

```console
npm run upgrade
```

## Docs

- [Remotion fundamentals](https://www.remotion.dev/docs/the-fundamentals)
- [`<Series>`](https://www.remotion.dev/docs/series)
- [`spring()`](https://www.remotion.dev/docs/spring)
- [`interpolate()`](https://www.remotion.dev/docs/interpolate)
