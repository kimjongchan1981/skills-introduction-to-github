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
        durationInFrames={540} // 총 18초 (30fps 기준)
        fps={30}
        width={1080} // 숏폼 비디오 세로 비율 (1080x1920)
        height={1920}
        // public/narration.wav 를 받아두었다면 'narration.wav' 로 바꾸면 나레이션이 붙는다
        defaultProps={{narrationFile: null as string | null}}
      />
    </>
  );
};
