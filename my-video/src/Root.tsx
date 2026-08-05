import { Composition } from 'remotion';
import { MyComposition } from './Composition';
import { ColorVideo } from './ColorVideo';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Empty"
        component={MyComposition}
        durationInFrames={60}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="ColorVideo"
        component={ColorVideo}
        // 3 scenes x 90 frames = 270 frames = 9s at 30fps
        durationInFrames={270}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
