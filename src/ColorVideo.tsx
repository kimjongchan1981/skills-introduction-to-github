import {Audio, Series, spring, staticFile, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import React from 'react';

// -------------------------------------------------------------
// 1. 팔레트 슬라이드 씬 (FOUR GRAYS)
// -------------------------------------------------------------
const PaletteScene = ({colors}: {colors: {name: string; hex: string}[]}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <div style={{flex: 1, backgroundColor: '#000', display: 'flex', flexDirection: 'column'}}>
      {colors.map((item, idx) => {
        const delay = idx * 4;
        const progress = spring({frame: frame - delay, fps, config: {damping: 14}});
        const translateY = interpolate(progress, [0, 1], [120, 0]);
        const opacity = interpolate(progress, [0, 1], [0, 1]);

        return (
          <div
            key={item.hex}
            style={{
              flex: 1,
              backgroundColor: item.hex,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              transform: `translateY(${translateY}px)`,
              opacity,
              color: idx === 3 ? '#111' : '#FFF',
              fontFamily: 'Inter, Helvetica, sans-serif',
            }}
          >
            <h2 style={{margin: 0, fontSize: 44, fontWeight: 800, letterSpacing: 2}}>{item.name}</h2>
            <p style={{margin: '8px 0 0 0', fontSize: 24, opacity: 0.7, fontWeight: 600}}>{item.hex}</p>
          </div>
        );
      })}
    </div>
  );
};

// -------------------------------------------------------------
// 2. 3D 입체 스택 & 팬(Fanned) 씬 (STACKED / FANNED)
// -------------------------------------------------------------
// 카드 색 위에서 읽히는 글자색 (밝은 카드는 검정, 어두운 카드는 흰색)
const labelColorOn = (hex: string) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.6 ? '#111' : '#FFF';
};

const Stacked3DScene = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const stackColors = ['#413C69', '#AD62AA', '#4A47A3', '#EAB9C9', '#32407B'];

  // 카메라/판 회전 각도 애니메이션
  const rotateX = interpolate(frame, [0, 60], [65, 50], {extrapolateRight: 'clamp'});
  const rotateZ = interpolate(frame, [0, 60], [0, -35], {extrapolateRight: 'clamp'});

  return (
    <div
      style={{
        flex: 1,
        backgroundColor: '#0A0A0C',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        // 원근이 약할수록 앞 카드가 덜 커져서 뒤 카드 라벨을 덜 가린다
        perspective: 1800,
      }}
    >
      <div
        style={{
          transform: `rotateX(${rotateX}deg) rotateZ(${rotateZ}deg)`,
          transformStyle: 'preserve-3d',
          position: 'relative',
          width: 420,
          height: 260,
        }}
      >
        {stackColors.map((hex, idx) => {
          const spread = spring({frame: frame - idx * 3, fps, config: {damping: 15}});
          // 화면상 간격 = offsetZ * sin(rotateX). 라벨 높이보다 넉넉해야 안 가려진다
          const offsetZ = interpolate(spread, [0, 1], [0, idx * 95]);

          return (
            <div
              key={hex}
              style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                backgroundColor: hex,
                borderRadius: 16,
                boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
                transform: `translateZ(${offsetZ}px)`,
                display: 'flex',
                alignItems: 'flex-end',
                padding: 18,
                color: labelColorOn(hex),
                fontSize: 22,
                fontWeight: 'bold',
                fontFamily: 'monospace',
              }}
            >
              {hex}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// -------------------------------------------------------------
// 3. 명도 기반 바 차트 씬 (BAR GRAPH ANIMATION)
// -------------------------------------------------------------
const LuminanceChartScene = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const chartData = [
    {hex: '#101820', val: 9},
    {hex: '#5E6A71', val: 42},
    {hex: '#BFC7CE', val: 78},
    {hex: '#F3F5F7', val: 96},
  ];

  return (
    <div
      style={{
        flex: 1,
        backgroundColor: '#0D0D0E',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-end',
        paddingBottom: 180,
        gap: 36,
      }}
    >
      {chartData.map((item, idx) => {
        const heightProgress = spring({frame: frame - idx * 5, fps, config: {damping: 12}});
        const barHeight = interpolate(heightProgress, [0, 1], [0, item.val * 6.5]);

        return (
          <div key={item.hex} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>
            <span style={{color: '#FFF', fontSize: 32, fontWeight: 800, fontFamily: 'sans-serif'}}>{item.val}</span>
            <div
              style={{
                width: 90,
                height: barHeight,
                backgroundColor: item.hex,
                borderRadius: '8px 8px 0 0',
              }}
            />
            <span style={{color: '#888', fontSize: 18, fontFamily: 'monospace', fontWeight: 600}}>{item.hex}</span>
          </div>
        );
      })}
    </div>
  );
};

// -------------------------------------------------------------
// 메인 시퀀스 타임라인 구성
// -------------------------------------------------------------
/**
 * narrationFile: public/ 안에 있는 나레이션 오디오 파일명.
 * 파일이 없으면 null로 두면 되고, 그 경우 무음으로 렌더된다.
 */
export const ColorVideo = ({narrationFile}: {narrationFile?: string | null}) => {
  const grays = [
    {name: 'MIDNIGHT BLACK', hex: '#101820'},
    {name: 'STEEL GRAY', hex: '#5E6A71'},
    {name: 'MIST GRAY', hex: '#BFC7CE'},
    {name: 'CLOUD WHITE', hex: '#F3F5F7'},
  ];

  return (
    <div style={{width: '100%', height: '100%', display: 'flex'}}>
      {narrationFile ? <Audio src={staticFile(narrationFile)} /> : null}
      <Series>
        {/* 1. 팔레트 리스트 씬 (180프레임 = 6초) */}
        <Series.Sequence durationInFrames={180}>
          <PaletteScene colors={grays} />
        </Series.Sequence>

        {/* 2. 3D 스택 씬 (180프레임 = 6초) */}
        <Series.Sequence durationInFrames={180}>
          <Stacked3DScene />
        </Series.Sequence>

        {/* 3. 바 차트 씬 (180프레임 = 6초) */}
        <Series.Sequence durationInFrames={180}>
          <LuminanceChartScene />
        </Series.Sequence>
      </Series>
    </div>
  );
};
