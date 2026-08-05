import {Composition} from 'remotion';
import {CourseIntro} from './CourseIntro';

export const RemotionRoot: React.FC = () => {
  return (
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
  );
};
