import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const BG = '#0d1117';
const SURFACE = '#161b22';
const BORDER = '#30363d';
const TEXT = '#e6edf3';
const MUTED = '#8b949e';
const ACCENT = '#2f81f7';
const GREEN = '#3fb950';
const PURPLE = '#a371f7';

const FONT =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif';

const STEPS = [
  {label: 'Create a branch', hint: 'my-first-branch', color: ACCENT},
  {label: 'Commit a file', hint: 'PROFILE.md', color: PURPLE},
  {label: 'Open a pull request', hint: 'main ← my-first-branch', color: ACCENT},
  {label: 'Merge your pull request', hint: 'Squash and merge', color: GREEN},
];

/**
 * A slowly drifting grid, so the flat background has some motion under the
 * text without competing with it.
 */
const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const offset = (frame * 0.35) % 80;

  return (
    <AbsoluteFill style={{backgroundColor: BG}}>
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${BORDER} 1px, transparent 1px), linear-gradient(90deg, ${BORDER} 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
          backgroundPosition: `${offset}px ${offset}px`,
          opacity: 0.35,
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 45%, rgba(47,129,247,0.18), transparent 60%)`,
        }}
      />
    </AbsoluteFill>
  );
};

const TitleCard: React.FC<{title: string; subtitle: string}> = ({
  title,
  subtitle,
}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const enter = spring({frame, fps, config: {damping: 200, mass: 0.6}});
  const subtitleEnter = spring({
    frame: frame - 12,
    fps,
    config: {damping: 200, mass: 0.6},
  });
  const exit = interpolate(
    frame,
    [durationInFrames - 20, durationInFrames],
    [1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: FONT,
        opacity: exit,
      }}
    >
      <div
        style={{
          fontSize: 104,
          fontWeight: 800,
          color: TEXT,
          letterSpacing: -3,
          opacity: enter,
          transform: `translateY(${interpolate(enter, [0, 1], [40, 0])}px)`,
        }}
      >
        {title}
      </div>
      <div
        style={{
          marginTop: 28,
          fontSize: 40,
          color: MUTED,
          opacity: subtitleEnter,
          transform: `translateY(${interpolate(subtitleEnter, [0, 1], [24, 0])}px)`,
        }}
      >
        {subtitle}
      </div>
    </AbsoluteFill>
  );
};

const StepRow: React.FC<{
  index: number;
  label: string;
  hint: string;
  color: string;
}> = ({index, label, hint, color}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const enter = spring({
    frame: frame - index * 18,
    fps,
    config: {damping: 200, mass: 0.7},
  });

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 32,
        padding: '28px 44px',
        marginBottom: 24,
        width: 1180,
        borderRadius: 16,
        backgroundColor: SURFACE,
        border: `1px solid ${BORDER}`,
        opacity: enter,
        transform: `translateX(${interpolate(enter, [0, 1], [-60, 0])}px)`,
      }}
    >
      <div
        style={{
          width: 64,
          height: 64,
          flexShrink: 0,
          borderRadius: '50%',
          backgroundColor: color,
          color: BG,
          fontSize: 32,
          fontWeight: 700,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {index + 1}
      </div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
        <div style={{fontSize: 44, fontWeight: 600, color: TEXT}}>{label}</div>
        <div style={{fontSize: 26, color: MUTED, fontFamily: 'monospace'}}>
          {hint}
        </div>
      </div>
    </div>
  );
};

const StepsCard: React.FC<{title: string}> = ({title}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const headerEnter = spring({frame, fps, config: {damping: 200}});
  const exit = interpolate(
    frame,
    [durationInFrames - 20, durationInFrames],
    [1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: FONT,
        opacity: exit,
      }}
    >
      <div
        style={{
          fontSize: 46,
          fontWeight: 700,
          color: MUTED,
          marginBottom: 56,
          letterSpacing: -1,
          opacity: headerEnter,
        }}
      >
        {title}
      </div>
      {STEPS.map((step, i) => (
        <StepRow key={step.label} index={i} {...step} />
      ))}
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const enter = spring({frame, fps, config: {damping: 200, mass: 0.6}});
  const pulse = 1 + 0.03 * Math.sin((frame / fps) * 3);

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: FONT,
      }}
    >
      <div
        style={{
          padding: '32px 72px',
          borderRadius: 999,
          backgroundColor: GREEN,
          color: BG,
          fontSize: 56,
          fontWeight: 700,
          opacity: enter,
          transform: `scale(${interpolate(enter, [0, 1], [0.7, 1]) * pulse})`,
        }}
      >
        Merge pull request
      </div>
      <div
        style={{
          marginTop: 40,
          fontSize: 36,
          color: MUTED,
          opacity: spring({frame: frame - 18, fps, config: {damping: 200}}),
        }}
      >
        You just contributed to a project on GitHub.
      </div>
    </AbsoluteFill>
  );
};

export const CourseIntro: React.FC<{title: string; subtitle: string}> = ({
  title,
  subtitle,
}) => {
  return (
    <AbsoluteFill>
      <Backdrop />
      <Sequence durationInFrames={120}>
        <TitleCard title={title} subtitle={subtitle} />
      </Sequence>
      <Sequence from={110} durationInFrames={260}>
        <StepsCard title={title} />
      </Sequence>
      <Sequence from={360}>
        <Outro />
      </Sequence>
    </AbsoluteFill>
  );
};
