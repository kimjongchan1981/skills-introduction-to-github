import {Composition} from 'remotion';
import {CourseIntro} from './CourseIntro';
import {ColorVideo} from './ColorVideo';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="CourseIntro"
        component={CourseIntro}
        durationInFrames={480}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          title: 'Introduction to GitHub',
          subtitle: 'Get started using GitHub in less than an hour.',
        }}
      />
      <Composition
        id="ColorEngine"
        component={ColorVideo}
        durationInFrames={270} // 총 9초 (30fps 기준)
        fps={30}
        width={1080} // 숏폼 비디오 세로 비율 (1080x1920)
        height={1920}
      />
    </>
  );
};
