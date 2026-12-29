import React, { useEffect, useRef, useState } from 'react';
import { AnimationType } from '../data/muscleAnatomyData';
import { Play, Pause, RotateCcw, Image as ImageIcon, Film } from 'lucide-react';

interface AnimatedExercisePlayerProps {
  animationType: AnimationType;
  exerciseName: string;
  targetHead: string;
  photo?: string;
  compact?: boolean;
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

// Smooth athletic tempo easing: pause slightly at bottom and top of rep
const repCurve = (phase: number) => {
  // phase in [0, 1) -> 0 (start/stretch) to 1 (peak contraction) back to 0
  const s = Math.sin(phase * Math.PI);
  return s * s * (3 - 2 * s);
};

interface Point { x: number; y: number }

const Limb: React.FC<{
  a: Point;
  b: Point;
  width?: number;
  color?: string;
  highlight?: boolean;
}> = ({ a, b, width = 13, color = '#1E293B', highlight = false }) => (
  <g>
    {highlight && (
      <line
        x1={a.x}
        y1={a.y}
        x2={b.x}
        y2={b.y}
        stroke="#3B82F6"
        strokeWidth={width + 8}
        strokeLinecap="round"
        opacity={0.35}
      />
    )}
    <line
      x1={a.x}
      y1={a.y}
      x2={b.x}
      y2={b.y}
      stroke={highlight ? '#2563EB' : color}
      strokeWidth={width}
      strokeLinecap="round"
    />
  </g>
);

const Joint: React.FC<{ p: Point; r?: number; active?: boolean }> = ({ p, r = 5, active = false }) => (
  <circle
    cx={p.x}
    cy={p.y}
    r={r}
    fill={active ? '#60A5FA' : '#FFFFFF'}
    stroke={active ? '#1D4ED8' : '#0F172A'}
    strokeWidth={2}
  />
);

const Dumbbell: React.FC<{ p: Point; size?: number; vertical?: boolean }> = ({ p, size = 12, vertical = false }) => (
  <g transform={`translate(${p.x}, ${p.y}) ${vertical ? 'rotate(90)' : ''}`}>
    <rect x={-size * 0.85} y={-2.5} width={size * 1.7} height={5} rx={2} fill="#334155" />
    <rect x={-size} y={-8} width={6} height={16} rx={2} fill="#0F172A" stroke="#60A5FA" strokeWidth={0.8} />
    <rect x={size - 6} y={-8} width={6} height={16} rx={2} fill="#0F172A" stroke="#60A5FA" strokeWidth={0.8} />
  </g>
);

const BarbellPlate: React.FC<{ p: Point; r?: number }> = ({ p, r = 18 }) => (
  <g>
    <circle cx={p.x} cy={p.y} r={r} fill="#1E293B" stroke="#2563EB" strokeWidth={2.5} />
    <circle cx={p.x} cy={p.y} r={r * 0.45} fill="#475569" stroke="#93C5FD" strokeWidth={1.2} />
    <circle cx={p.x} cy={p.y} r={3.5} fill="#E2E8F0" />
  </g>
);

const Head: React.FC<{ p: Point; r?: number }> = ({ p, r = 12 }) => (
  <g>
    <circle cx={p.x} cy={p.y} r={r} fill="#0F172A" />
    <path
      d={`M ${p.x - r * 0.45} ${p.y - r * 0.25} A ${r * 0.65} ${r * 0.65} 0 0 1 ${p.x + r * 0.45} ${p.y - r * 0.25}`}
      fill="none"
      stroke="#60A5FA"
      strokeWidth={2}
      strokeLinecap="round"
    />
  </g>
);

const Floor: React.FC<{ y?: number }> = ({ y = 205 }) => (
  <g>
    <line x1={18} y1={y} x2={342} y2={y} stroke="#CBD5E1" strokeWidth={2} strokeLinecap="round" />
    <rect x={18} y={y} width={324} height={6} fill="#E2E8F0" opacity={0.5} />
  </g>
);

const MotionArrow: React.FC<{ x: number; y: number; dir: 'up' | 'down' | 'left' | 'right'; active: boolean }> = ({
  x,
  y,
  dir,
  active
}) => {
  const rotate = dir === 'up' ? 0 : dir === 'down' ? 180 : dir === 'right' ? 90 : -90;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate})`} opacity={active ? 0.95 : 0.3}>
      <path d="M 0 -10 L 6 -2 L 2 -2 L 2 10 L -2 10 L -2 -2 L -6 -2 Z" fill="#2563EB" />
    </g>
  );
};

// Renders the exact kinematic biomechanics scene for any of the 40+ exercise types
const renderExerciseFrame = (type: AnimationType, t: number, pulse: number) => {
  // t in [0, 1], 0 = start/stretch, 1 = contracted/peak
  const glowColor = `rgba(37, 99, 235, ${0.25 + pulse * 0.55})`;

  switch (type) {
    case 'bench-press': {
      const barY = lerp(124, 62, t);
      const shoulder = { x: 148, y: 126 };
      const elbow = { x: 158, y: lerp(142, 92, t) };
      const wrist = { x: 152, y: barY };
      return (
        <g>
          <Floor y={202} />
          {/* Bench & rack */}
          <rect x={100} y={134} width={128} height={10} rx={3} fill="#334155" />
          <rect x={115} y={144} width={8} height={58} fill="#475569" />
          <rect x={208} y={144} width={8} height={58} fill="#475569" />
          <line x1={122} y1={52} x2={122} y2={202} stroke="#94A3B8" strokeWidth={5} />
          {/* Body horizontal */}
          <Head p={{ x: 118, y: 122 }} />
          <Limb a={{ x: 132, y: 128 }} b={{ x: 205, y: 128 }} width={18} color="#0F172A" />
          {/* Chest highlight */}
          <ellipse cx={155} cy={121} rx={16} ry={8} fill={glowColor} />
          {/* Legs */}
          <Limb a={{ x: 205, y: 128 }} b={{ x: 238, y: 150 }} width={13} />
          <Limb a={{ x: 238, y: 150 }} b={{ x: 242, y: 196 }} width={11} />
          {/* Arms pressing */}
          <Limb a={shoulder} b={elbow} width={11} highlight />
          <Limb a={elbow} b={wrist} width={10} highlight />
          <Joint p={elbow} r={4} active />
          <BarbellPlate p={{ x: 152, y: barY }} r={21} />
          <MotionArrow x={202} y={88} dir={t > 0.5 ? 'up' : 'down'} active />
        </g>
      );
    }

    case 'incline-press': {
      const shoulder = { x: 154, y: 110 };
      const wrist = { x: lerp(164, 174, t), y: lerp(96, 48, t) };
      const elbow = { x: lerp(142, 165, t), y: lerp(124, 78, t) };
      return (
        <g>
          <Floor y={202} />
          {/* 30 deg incline bench */}
          <line x1={115} y1={88} x2={198} y2={148} stroke="#334155" strokeWidth={11} strokeLinecap="round" />
          <line x1={198} y1={148} x2={236} y2={148} stroke="#334155" strokeWidth={10} strokeLinecap="round" />
          <line x1={134} y1={108} x2={134} y2={202} stroke="#64748B" strokeWidth={6} />
          <line x1={210} y1={148} x2={210} y2={202} stroke="#64748B" strokeWidth={6} />
          {/* Body */}
          <Head p={{ x: 136, y: 88 }} />
          <Limb a={{ x: 145, y: 100 }} b={{ x: 196, y: 138 }} width={18} color="#0F172A" />
          <circle cx={158} cy={104} r={14} fill={glowColor} />
          <Limb a={{ x: 196, y: 138 }} b={{ x: 236, y: 146 }} width={13} />
          <Limb a={{ x: 236, y: 146 }} b={{ x: 242, y: 196 }} width={11} />
          <Limb a={shoulder} b={elbow} width={11} highlight />
          <Limb a={elbow} b={wrist} width={10} highlight />
          <Dumbbell p={wrist} size={11} />
          <MotionArrow x={212} y={70} dir="up" active />
        </g>
      );
    }

    case 'chest-fly': {
      // Front-view fly arc
      const spread = lerp(74, 14, t);
      const yPos = lerp(110, 62, t);
      const lShoulder = { x: 158, y: 118 };
      const rShoulder = { x: 202, y: 118 };
      const lHand = { x: 180 - spread, y: yPos };
      const rHand = { x: 180 + spread, y: yPos };
      const lElbow = { x: 180 - spread * 0.72, y: lerp(124, 86, t) };
      const rElbow = { x: 180 + spread * 0.72, y: lerp(124, 86, t) };
      return (
        <g>
          <Floor y={202} />
          <rect x={150} y={136} width={60} height={14} rx={4} fill="#334155" />
          <rect x={175} y={150} width={10} height={52} fill="#64748B" />
          <ellipse cx={180} cy={120} rx={28} ry={16} fill="#0F172A" />
          <ellipse cx={180} cy={118} rx={24} ry={12} fill={glowColor} />
          <Head p={{ x: 180, y: 98 }} r={11} />
          <Limb a={lShoulder} b={lElbow} width={11} highlight />
          <Limb a={lElbow} b={lHand} width={10} highlight />
          <Limb a={rShoulder} b={rElbow} width={11} highlight />
          <Limb a={rElbow} b={rHand} width={10} highlight />
          <Dumbbell p={lHand} size={10} vertical />
          <Dumbbell p={rHand} size={10} vertical />
          <MotionArrow x={180 - spread + 4} y={yPos - 22} dir="right" active />
          <MotionArrow x={180 + spread - 4} y={yPos - 22} dir="left" active />
        </g>
      );
    }

    case 'pushup': {
      const drop = lerp(34, 0, t); // 0 = high plank, 1 = lowered? Let's make t=1 top push
      const hipY = 166 - drop * 0.75;
      const shoulderY = 152 - drop;
      const head = { x: 242, y: shoulderY - 12 };
      const shoulder = { x: 222, y: shoulderY };
      const hip = { x: 146, y: hipY };
      const foot = { x: 86, y: 198 };
      const elbow = { x: lerp(206, 224, t), y: lerp(164, 152, t) };
      const hand = { x: 226, y: 199 };
      return (
        <g>
          <Floor y={204} />
          <Limb a={foot} b={hip} width={13} color="#1E293B" />
          <Limb a={hip} b={shoulder} width={16} color="#0F172A" />
          <ellipse cx={204} cy={shoulderY + 4} rx={18} ry={8} fill={glowColor} />
          <Head p={head} r={11} />
          <Limb a={shoulder} b={elbow} width={10} highlight />
          <Limb a={elbow} b={hand} width={9} highlight />
          <Joint p={elbow} r={3.5} active />
          <MotionArrow x={265} y={138} dir={t > 0.5 ? 'up' : 'down'} active />
        </g>
      );
    }

    case 'dips': {
      const yShift = lerp(26, 0, t);
      const shoulder = { x: 176, y: 92 + yShift };
      const elbow = { x: 148, y: 108 + yShift * 0.5 };
      const hand = { x: 162, y: 120 };
      return (
        <g>
          <Floor y={204} />
          {/* Dip bars */}
          <line x1={120} y1={122} x2={220} y2={122} stroke="#334155" strokeWidth={7} strokeLinecap="round" />
          <line x1={134} y1={122} x2={134} y2={204} stroke="#64748B" strokeWidth={6} />
          <line x1={206} y1={122} x2={206} y2={204} stroke="#64748B" strokeWidth={6} />
          {/* Body */}
          <Head p={{ x: 184, y: 72 + yShift }} r={11} />
          <Limb a={shoulder} b={{ x: 170, y: 138 + yShift }} width={17} color="#0F172A" />
          <Limb a={{ x: 170, y: 138 + yShift }} b={{ x: 176, y: 170 + yShift * 0.6 }} width={13} />
          <Limb a={{ x: 176, y: 170 + yShift * 0.6 }} b={{ x: 158, y: 186 + yShift * 0.4 }} width={11} />
          <circle cx={166} cy={98 + yShift} r={13} fill={glowColor} />
          <Limb a={shoulder} b={elbow} width={10} highlight />
          <Limb a={elbow} b={hand} width={9} highlight />
          <MotionArrow x={228} y={102} dir={t > 0.5 ? 'up' : 'down'} active />
        </g>
      );
    }

    case 'overhead-press': {
      const barY = lerp(82, 34, t);
      const shoulder = { x: 180, y: 84 };
      const lEl = { x: lerp(152, 148, t), y: lerp(96, 58, t) };
      const rEl = { x: lerp(208, 212, t), y: lerp(96, 58, t) };
      const lHand = { x: 146, y: barY };
      const rHand = { x: 214, y: barY };
      return (
        <g>
          <Floor y={204} />
          {/* Standing front athlete */}
          <Head p={{ x: 180, y: 64 }} r={11} />
          <Limb a={{ x: 168, y: 132 }} b={{ x: 162, y: 200 }} width={13} />
          <Limb a={{ x: 192, y: 132 }} b={{ x: 198, y: 200 }} width={13} />
          <rect x={162} y={78} width={36} height={56} rx={12} fill="#0F172A" />
          <ellipse cx={160} cy={84} rx={12} ry={10} fill={glowColor} />
          <ellipse cx={200} cy={84} rx={12} ry={10} fill={glowColor} />
          <Limb a={{ x: 162, y: 84 }} b={lEl} width={10} highlight />
          <Limb a={lEl} b={lHand} width={9} highlight />
          <Limb a={{ x: 198, y: 84 }} b={rEl} width={10} highlight />
          <Limb a={rEl} b={rHand} width={9} highlight />
          {/* Barbell */}
          <line x1={110} y1={barY} x2={250} y2={barY} stroke="#334155" strokeWidth={5} />
          <BarbellPlate p={{ x: 112, y: barY }} r={14} />
          <BarbellPlate p={{ x: 248, y: barY }} r={14} />
          <MotionArrow x={274} y={56} dir={t > 0.5 ? 'up' : 'down'} active />
        </g>
      );
    }

    case 'lateral-raise': {
      const ang = lerp(0.15, 1.48, t);
      const len = 46;
      const lShoulder = { x: 158, y: 86 };
      const rShoulder = { x: 202, y: 86 };
      const lHand = { x: lShoulder.x - Math.sin(ang) * len, y: lShoulder.y + Math.cos(ang) * len };
      const rHand = { x: rShoulder.x + Math.sin(ang) * len, y: rShoulder.y + Math.cos(ang) * len };
      return (
        <g>
          <Floor y={204} />
          <Head p={{ x: 180, y: 62 }} r={11} />
          <Limb a={{ x: 168, y: 134 }} b={{ x: 164, y: 200 }} width={13} />
          <Limb a={{ x: 192, y: 134 }} b={{ x: 196, y: 200 }} width={13} />
          <rect x={160} y={78} width={40} height={58} rx={12} fill="#0F172A" />
          <circle cx={158} cy={85} r={13} fill={glowColor} />
          <circle cx={202} cy={85} r={13} fill={glowColor} />
          <Limb a={lShoulder} b={lHand} width={10} highlight />
          <Limb a={rShoulder} b={rHand} width={10} highlight />
          <Dumbbell p={lHand} size={9} />
          <Dumbbell p={rHand} size={9} />
          <MotionArrow x={96} y={96} dir="up" active={t > 0.25} />
          <MotionArrow x={264} y={96} dir="up" active={t > 0.25} />
        </g>
      );
    }

    case 'front-raise': {
      const ang = lerp(0.1, 1.5, t);
      const shoulder = { x: 168, y: 84 };
      const hand = { x: shoulder.x + Math.sin(ang) * 48, y: shoulder.y + Math.cos(ang) * 48 };
      return (
        <g>
          <Floor y={204} />
          <Head p={{ x: 170, y: 60 }} r={11} />
          <Limb a={{ x: 168, y: 136 }} b={{ x: 168, y: 200 }} width={14} />
          <Limb a={{ x: 168, y: 82 }} b={{ x: 168, y: 136 }} width={18} color="#0F172A" />
          <circle cx={172} cy={84} r={13} fill={glowColor} />
          <Limb a={shoulder} b={hand} width={10} highlight />
          <Dumbbell p={hand} size={9} vertical />
          <MotionArrow x={236} y={96} dir={t > 0.5 ? 'up' : 'down'} active />
        </g>
      );
    }

    case 'upright-row': {
      const barY = lerp(128, 76, t);
      const lEl = { x: lerp(152, 134, t), y: lerp(108, 74, t) };
      const rEl = { x: lerp(208, 226, t), y: lerp(108, 74, t) };
      return (
        <g>
          <Floor y={204} />
          <Head p={{ x: 180, y: 62 }} r={11} />
          <Limb a={{ x: 168, y: 134 }} b={{ x: 162, y: 200 }} width={13} />
          <Limb a={{ x: 192, y: 134 }} b={{ x: 198, y: 200 }} width={13} />
          <rect x={160} y={78} width={40} height={58} rx={12} fill="#0F172A" />
          <ellipse cx={180} cy={80} rx={24} ry={10} fill={glowColor} />
          <Limb a={{ x: 160, y: 84 }} b={lEl} width={10} highlight />
          <Limb a={lEl} b={{ x: 164, y: barY }} width={9} highlight />
          <Limb a={{ x: 200, y: 84 }} b={rEl} width={10} highlight />
          <Limb a={rEl} b={{ x: 196, y: barY }} width={9} highlight />
          <line x1={128} y1={barY} x2={232} y2={barY} stroke="#334155" strokeWidth={5} />
          <BarbellPlate p={{ x: 128, y: barY }} r={11} />
          <BarbellPlate p={{ x: 232, y: barY }} r={11} />
          <MotionArrow x={256} y={96} dir="up" active />
        </g>
      );
    }

    case 'shrug': {
      const lift = lerp(0, -14, t);
      return (
        <g>
          <Floor y={204} />
          <Head p={{ x: 180, y: 62 }} r={11} />
          <Limb a={{ x: 168, y: 136 }} b={{ x: 162, y: 200 }} width={13} />
          <Limb a={{ x: 192, y: 136 }} b={{ x: 198, y: 200 }} width={13} />
          <rect x={160} y={80 + lift * 0.4} width={40} height={58} rx={12} fill="#0F172A" />
          <polygon points={`160,${84 + lift} 180,${70 + lift} 200,${84 + lift}`} fill={glowColor} />
          <Limb a={{ x: 158, y: 86 + lift }} b={{ x: 148, y: 146 + lift }} width={10} highlight />
          <Limb a={{ x: 202, y: 86 + lift }} b={{ x: 212, y: 146 + lift }} width={10} highlight />
          <Dumbbell p={{ x: 148, y: 146 + lift }} size={11} vertical />
          <Dumbbell p={{ x: 212, y: 146 + lift }} size={11} vertical />
          <MotionArrow x={180} y={40} dir="up" active={t > 0.3} />
        </g>
      );
    }

    case 'rear-delt-fly': {
      const spread = lerp(10, 56, t);
      const handY = lerp(142, 92, t);
      return (
        <g>
          <Floor y={204} />
          <Head p={{ x: 180, y: 84 }} r={11} />
          <Limb a={{ x: 168, y: 122 }} b={{ x: 162, y: 200 }} width={13} />
          <Limb a={{ x: 192, y: 122 }} b={{ x: 198, y: 200 }} width={13} />
          <ellipse cx={180} cy={104} rx={26} ry={16} fill="#0F172A" />
          <circle cx={158} cy={100} r={12} fill={glowColor} />
          <circle cx={202} cy={100} r={12} fill={glowColor} />
          <Limb a={{ x: 158, y: 102 }} b={{ x: 180 - spread, y: handY }} width={10} highlight />
          <Limb a={{ x: 202, y: 102 }} b={{ x: 180 + spread, y: handY }} width={10} highlight />
          <Dumbbell p={{ x: 180 - spread, y: handY }} size={8} />
          <Dumbbell p={{ x: 180 + spread, y: handY }} size={8} />
          <MotionArrow x={108} y={108} dir="up" active />
          <MotionArrow x={252} y={108} dir="up" active />
        </g>
      );
    }

    case 'face-pull': {
      const pullX = lerp(228, 174, t);
      const elbowX = lerp(212, 138, t);
      return (
        <g>
          <Floor y={204} />
          {/* Cable machine right */}
          <rect x={282} y={32} width={16} height={172} rx={3} fill="#475569" />
          <circle cx={280} cy={72} r={8} fill="#1E293B" stroke="#2563EB" strokeWidth={2} />
          <line x1={276} y1={72} x2={pullX} y2={74} stroke="#0F172A" strokeWidth={3} strokeDasharray="4 2" />
          {/* Athlete facing right */}
          <Head p={{ x: 162, y: 66 }} r={11} />
          <Limb a={{ x: 158, y: 136 }} b={{ x: 146, y: 200 }} width={13} />
          <Limb a={{ x: 168, y: 136 }} b={{ x: 182, y: 200 }} width={13} />
          <Limb a={{ x: 162, y: 84 }} b={{ x: 162, y: 136 }} width={18} color="#0F172A" />
          <circle cx={154} cy={84} r={14} fill={glowColor} />
          <Limb a={{ x: 160, y: 84 }} b={{ x: elbowX, y: 74 }} width={10} highlight />
          <Limb a={{ x: elbowX, y: 74 }} b={{ x: pullX, y: 74 }} width={9} highlight />
          <Joint p={{ x: pullX, y: 74 }} r={4.5} active />
          <MotionArrow x={122} y={74} dir="left" active />
        </g>
      );
    }

    case 'pullup': {
      const lift = lerp(0, -44, t);
      const shoulderY = 100 + lift;
      const headY = 78 + lift;
      const lEl = { x: lerp(152, 136, t), y: lerp(72, 92, t) + lift * 0.15 };
      const rEl = { x: lerp(208, 224, t), y: lerp(72, 92, t) + lift * 0.15 };
      return (
        <g>
          <Floor y={204} />
          {/* Pull-up bar */}
          <line x1={96} y1={42} x2={264} y2={42} stroke="#0F172A" strokeWidth={7} strokeLinecap="round" />
          <line x1={108} y1={42} x2={108} y2={204} stroke="#94A3B8" strokeWidth={5} />
          <line x1={252} y1={42} x2={252} y2={204} stroke="#94A3B8" strokeWidth={5} />
          {/* Back/Lat athlete */}
          <Head p={{ x: 180, y: headY }} r={11} />
          <polygon
            points={`154,${shoulderY - 4} 206,${shoulderY - 4} 194,${shoulderY + 50} 166,${shoulderY + 50}`}
            fill="#0F172A"
          />
          <polygon
            points={`158,${shoulderY + 4} 202,${shoulderY + 4} 192,${shoulderY + 46} 168,${shoulderY + 46}`}
            fill={glowColor}
          />
          <Limb a={{ x: 170, y: shoulderY + 48 }} b={{ x: 164, y: 188 + lift * 0.6 }} width={12} />
          <Limb a={{ x: 190, y: shoulderY + 48 }} b={{ x: 196, y: 188 + lift * 0.6 }} width={12} />
          <Limb a={{ x: 156, y: shoulderY }} b={lEl} width={10} highlight />
          <Limb a={lEl} b={{ x: 146, y: 42 }} width={9} highlight />
          <Limb a={{ x: 204, y: shoulderY }} b={rEl} width={10} highlight />
          <Limb a={rEl} b={{ x: 214, y: 42 }} width={9} highlight />
          <MotionArrow x={280} y={96} dir="up" active />
        </g>
      );
    }

    case 'lat-pulldown': {
      const barY = lerp(42, 102, t);
      const lEl = { x: lerp(142, 152, t), y: lerp(72, 118, t) };
      const rEl = { x: lerp(218, 208, t), y: lerp(72, 118, t) };
      return (
        <g>
          <Floor y={204} />
          <line x1={180} y1={14} x2={180} y2={barY} stroke="#334155" strokeWidth={3} strokeDasharray="4 2" />
          <line x1={122} y1={barY} x2={238} y2={barY} stroke="#0F172A" strokeWidth={6} strokeLinecap="round" />
          <rect x={156} y={160} width={48} height={10} rx={3} fill="#475569" />
          <rect x={176} y={170} width={8} height={34} fill="#64748B" />
          <Head p={{ x: 180, y: 80 }} r={11} />
          <polygon points="154,96 206,96 194,158 166,158" fill="#0F172A" />
          <polygon points="158,104 202,104 192,150 168,150" fill={glowColor} />
          <Limb a={{ x: 158, y: 98 }} b={lEl} width={10} highlight />
          <Limb a={lEl} b={{ x: 132, y: barY }} width={9} highlight />
          <Limb a={{ x: 202, y: 98 }} b={rEl} width={10} highlight />
          <Limb a={rEl} b={{ x: 228, y: barY }} width={9} highlight />
          <MotionArrow x={262} y={76} dir="down" active />
        </g>
      );
    }

    case 'barbell-row': {
      const barY = lerp(164, 116, t);
      const shoulder = { x: 196, y: 96 };
      const hip = { x: 140, y: 122 };
      const elbow = { x: lerp(198, 174, t), y: lerp(132, 86, t) };
      return (
        <g>
          <Floor y={204} />
          <Limb a={hip} b={{ x: 156, y: 162 }} width={14} />
          <Limb a={{ x: 156, y: 162 }} b={{ x: 146, y: 200 }} width={12} />
          <Limb a={hip} b={shoulder} width={18} color="#0F172A" />
          <ellipse cx={170} cy={104} rx={18} ry={9} transform="rotate(-24 170 104)" fill={glowColor} />
          <Head p={{ x: 214, y: 84 }} r={11} />
          <Limb a={shoulder} b={elbow} width={11} highlight />
          <Limb a={elbow} b={{ x: 196, y: barY }} width={10} highlight />
          <BarbellPlate p={{ x: 196, y: barY }} r={20} />
          <MotionArrow x={242} y={136} dir="up" active />
        </g>
      );
    }

    case 'seated-row': {
      const pullX = lerp(218, 162, t);
      const elbowX = lerp(188, 128, t);
      return (
        <g>
          <Floor y={204} />
          <rect x={282} y={40} width={16} height={164} rx={3} fill="#475569" />
          <line x1={282} y1={132} x2={pullX} y2={132} stroke="#0F172A" strokeWidth={3} strokeDasharray="4 2" />
          {/* Bench */}
          <rect x={110} y={160} width={96} height={10} rx={3} fill="#334155" />
          <rect x={120} y={170} width={8} height={34} fill="#64748B" />
          {/* Athlete */}
          <Head p={{ x: 150, y: 78 }} r={11} />
          <Limb a={{ x: 150, y: 154 }} b={{ x: 206, y: 152 }} width={13} />
          <Limb a={{ x: 206, y: 152 }} b={{ x: 238, y: 174 }} width={12} />
          <Limb a={{ x: 150, y: 98 }} b={{ x: 150, y: 156 }} width={18} color="#0F172A" />
          <ellipse cx={142} cy={120} rx={10} ry={20} fill={glowColor} />
          <Limb a={{ x: 150, y: 102 }} b={{ x: elbowX, y: 128 }} width={10} highlight />
          <Limb a={{ x: elbowX, y: 128 }} b={{ x: pullX, y: 132 }} width={9} highlight />
          <Joint p={{ x: pullX, y: 132 }} r={5} active />
          <MotionArrow x={106} y={128} dir="left" active />
        </g>
      );
    }

    case 'deadlift': {
      const hip = { x: lerp(136, 174, t), y: lerp(132, 124, t) };
      const shoulder = { x: lerp(196, 174, t), y: lerp(110, 74, t) };
      const knee = { x: lerp(176, 174, t), y: lerp(162, 164, t) };
      const bar = { x: 186, y: lerp(180, 134, t) };
      return (
        <g>
          <Floor y={204} />
          <Limb a={hip} b={knee} width={15} highlight />
          <Limb a={knee} b={{ x: 164, y: 200 }} width={13} />
          <Limb a={hip} b={shoulder} width={19} color="#0F172A" />
          <ellipse cx={(hip.x + shoulder.x) / 2 - 4} cy={(hip.y + shoulder.y) / 2} rx={12} ry={22} fill={glowColor} />
          <Head p={{ x: shoulder.x + lerp(14, 0, t), y: shoulder.y - 16 }} r={11} />
          <Limb a={shoulder} b={bar} width={10} color="#334155" />
          <BarbellPlate p={bar} r={22} />
          <MotionArrow x={242} y={140} dir="up" active />
        </g>
      );
    }

    case 'romanian-deadlift': {
      // Hinge back with nearly straight legs
      const hip = { x: lerp(132, 174, t), y: 124 };
      const shoulder = { x: lerp(212, 174, t), y: lerp(118, 72, t) };
      const bar = { x: lerp(206, 184, t), y: lerp(166, 128, t) };
      return (
        <g>
          <Floor y={204} />
          <Limb a={hip} b={{ x: 166, y: 162 }} width={15} highlight />
          <Limb a={{ x: 166, y: 162 }} b={{ x: 162, y: 200 }} width={13} />
          <Limb a={hip} b={shoulder} width={18} color="#0F172A" />
          <ellipse cx={(hip.x + 166) / 2 - 4} cy={144} rx={9} ry={18} fill={glowColor} />
          <Head p={{ x: shoulder.x + lerp(14, 0, t), y: shoulder.y - 16 }} r={11} />
          <Limb a={shoulder} b={bar} width={10} color="#334155" />
          <BarbellPlate p={bar} r={19} />
          <MotionArrow x={246} y={120} dir="up" active />
        </g>
      );
    }

    case 'back-extension': {
      const ang = lerp(1.1, 0.05, t); // 0 = straight line
      const hip = { x: 170, y: 138 };
      const shoulder = { x: hip.x + Math.cos(ang - 0.65) * 52, y: hip.y - Math.sin(ang - 0.65) * 52 };
      const sx = hip.x + lerp(48, 34, t);
      const sy = hip.y + lerp(28, -32, t);
      return (
        <g>
          <Floor y={204} />
          <line x1={120} y1={194} x2={176} y2={140} stroke="#475569" strokeWidth={8} strokeLinecap="round" />
          <rect x={162} y={136} width={18} height={10} rx={3} fill="#0F172A" />
          <Limb a={{ x: 122, y: 192 }} b={hip} width={14} color="#1E293B" />
          <Limb a={hip} b={{ x: sx, y: sy }} width={17} highlight />
          <Head p={{ x: sx + 12, y: sy - 10 }} r={11} />
          <circle cx={hip.x + 10} cy={hip.y - 4} r={12} fill={glowColor} />
          <MotionArrow x={252} y={126} dir="up" active />
        </g>
      );
    }

    case 'bicep-curl':
    case 'hammer-curl': {
      const ang = lerp(0.18, 2.5, t);
      const shoulder = { x: 168, y: 84 };
      const elbow = { x: 172, y: 126 };
      const wrist = { x: elbow.x + Math.sin(ang) * 38, y: elbow.y + Math.cos(ang) * 38 };
      return (
        <g>
          <Floor y={204} />
          <Head p={{ x: 168, y: 60 }} r={11} />
          <Limb a={{ x: 168, y: 136 }} b={{ x: 168, y: 200 }} width={14} />
          <Limb a={{ x: 168, y: 80 }} b={{ x: 168, y: 136 }} width={19} color="#0F172A" />
          {/* Bicep peak pulse */}
          <circle cx={175} cy={104} r={12 + t * 3} fill={glowColor} />
          <Limb a={shoulder} b={elbow} width={12} color="#1E293B" />
          <Limb a={elbow} b={wrist} width={10} highlight />
          <Joint p={elbow} r={4} active />
          <Dumbbell p={wrist} size={10} vertical={type === 'hammer-curl'} />
          <MotionArrow x={228} y={120} dir={t > 0.5 ? 'up' : 'down'} active />
        </g>
      );
    }

    case 'tricep-pushdown': {
      const elbow = { x: 178, y: 120 };
      const ang = lerp(2.2, 0.2, t);
      const wrist = { x: elbow.x + Math.sin(ang) * 38, y: elbow.y + Math.cos(ang) * 38 };
      return (
        <g>
          <Floor y={204} />
          <rect x={264} y={24} width={16} height={180} rx={3} fill="#475569" />
          <circle cx={260} cy={38} r={8} fill="#1E293B" stroke="#2563EB" strokeWidth={2} />
          <line x1={258} y1={38} x2={wrist.x} y2={wrist.y} stroke="#0F172A" strokeWidth={3} strokeDasharray="4 2" />
          <Head p={{ x: 164, y: 60 }} r={11} />
          <Limb a={{ x: 164, y: 136 }} b={{ x: 158, y: 200 }} width={14} />
          <Limb a={{ x: 164, y: 80 }} b={{ x: 164, y: 136 }} width={19} color="#0F172A" />
          <circle cx={166} cy={104} r={12 + t * 3} fill={glowColor} />
          <Limb a={{ x: 168, y: 82 }} b={elbow} width={12} highlight />
          <Limb a={elbow} b={wrist} width={10} highlight />
          <Joint p={wrist} r={4.5} active />
          <MotionArrow x={238} y={136} dir="down" active />
        </g>
      );
    }

    case 'overhead-tricep': {
      const elbow = { x: 166, y: 54 };
      const wrist = { x: lerp(146, 166, t), y: lerp(80, 18, t) };
      return (
        <g>
          <Floor y={204} />
          <Head p={{ x: 174, y: 74 }} r={11} />
          <Limb a={{ x: 172, y: 142 }} b={{ x: 170, y: 200 }} width={14} />
          <Limb a={{ x: 172, y: 88 }} b={{ x: 172, y: 142 }} width={19} color="#0F172A" />
          <circle cx={166} cy={66} r={13 + t * 2} fill={glowColor} />
          <Limb a={{ x: 168, y: 88 }} b={elbow} width={11} highlight />
          <Limb a={elbow} b={wrist} width={10} highlight />
          <Dumbbell p={wrist} size={10} />
          <MotionArrow x={212} y={48} dir="up" active />
        </g>
      );
    }

    case 'wrist-curl': {
      const handY = lerp(142, 108, t);
      return (
        <g>
          <Floor y={204} />
          <rect x={80} y={138} width={120} height={14} rx={4} fill="#334155" />
          <Limb a={{ x: 100, y: 130 }} b={{ x: 196, y: 130 }} width={16} color="#0F172A" />
          <ellipse cx={160} cy={130} rx={22} ry={10} fill={glowColor} />
          <Limb a={{ x: 196, y: 130 }} b={{ x: 236, y: handY }} width={11} highlight />
          <Dumbbell p={{ x: 236, y: handY }} size={13} vertical />
          <MotionArrow x={264} y={120} dir="up" active />
        </g>
      );
    }

    case 'plank': {
      const breath = t * 2.5;
      return (
        <g>
          <Floor y={204} />
          <rect x={60} y={199} width={240} height={5} rx={2} fill="#BFDBFE" />
          <Limb a={{ x: 88, y: 192 }} b={{ x: 158, y: 156 - breath }} width={14} />
          <Limb a={{ x: 158, y: 156 - breath }} b={{ x: 226, y: 148 - breath }} width={17} color="#0F172A" />
          <ellipse cx={190} cy={156 - breath} rx={26} ry={9} fill={glowColor} />
          <Head p={{ x: 248, y: 140 - breath }} r={11} />
          <Limb a={{ x: 226, y: 148 - breath }} b={{ x: 226, y: 192 }} width={11} />
          <Limb a={{ x: 226, y: 192 }} b={{ x: 262, y: 192 }} width={10} />
          <text x={180} y={118} textAnchor="middle" fill="#1D4ED8" fontSize={11} fontWeight={700} fontFamily="JetBrains Mono">
            BRACE CORE · 30–60s
          </text>
        </g>
      );
    }

    case 'side-plank': {
      const breath = t * 3;
      return (
        <g>
          <Floor y={204} />
          <rect x={60} y={199} width={240} height={5} rx={2} fill="#BFDBFE" />
          <Limb a={{ x: 96, y: 192 }} b={{ x: 170, y: 148 - breath }} width={14} />
          <Limb a={{ x: 170, y: 148 - breath }} b={{ x: 226, y: 120 - breath }} width={17} highlight />
          <ellipse cx={192} cy={138 - breath} rx={18} ry={8} fill={glowColor} />
          <Head p={{ x: 244, y: 108 - breath }} r={11} />
          <Limb a={{ x: 226, y: 120 - breath }} b={{ x: 226, y: 192 }} width={10} />
          <MotionArrow x={170} y={112} dir="up" active />
        </g>
      );
    }

    case 'hanging-leg-raise': {
      const legAng = lerp(0.05, 1.65, t);
      const hip = { x: 172, y: 122 };
      const foot = { x: hip.x + Math.sin(legAng) * 62, y: hip.y + Math.cos(legAng) * 62 };
      return (
        <g>
          <Floor y={204} />
          <line x1={120} y1={28} x2={240} y2={28} stroke="#0F172A" strokeWidth={7} strokeLinecap="round" />
          <Limb a={{ x: 172, y: 74 }} b={{ x: 172, y: 28 }} width={10} />
          <Head p={{ x: 172, y: 62 }} r={11} />
          <Limb a={{ x: 172, y: 74 }} b={hip} width={18} color="#0F172A" />
          <ellipse cx={178} cy={104} rx={12} ry={20} fill={glowColor} />
          <Limb a={hip} b={foot} width={13} highlight />
          <MotionArrow x={246} y={120} dir="up" active />
        </g>
      );
    }

    case 'crunch': {
      const curl = lerp(0, 32, t);
      return (
        <g>
          <Floor y={204} />
          <rect x={60} y={199} width={240} height={5} rx={2} fill="#BFDBFE" />
          <Limb a={{ x: 178, y: 188 }} b={{ x: 214, y: 146 }} width={13} />
          <Limb a={{ x: 214, y: 146 }} b={{ x: 248, y: 194 }} width={12} />
          <Limb a={{ x: 178, y: 188 }} b={{ x: 122 + curl * 0.45, y: 186 - curl }} width={18} highlight />
          <ellipse cx={154} cy={176 - curl * 0.3} rx={16} ry={9} fill={glowColor} />
          <Head p={{ x: 108 + curl * 0.65, y: 178 - curl * 1.15 }} r={11} />
          <MotionArrow x={136} y={118} dir="right" active />
        </g>
      );
    }

    case 'russian-twist': {
      const twist = lerp(-28, 28, t);
      return (
        <g>
          <Floor y={204} />
          <rect x={70} y={199} width={220} height={5} rx={2} fill="#BFDBFE" />
          <Limb a={{ x: 180, y: 162 }} b={{ x: 180, y: 112 }} width={18} color="#0F172A" />
          <ellipse cx={180} cy={138} rx={18} ry={14} fill={glowColor} />
          <Head p={{ x: 180, y: 92 }} r={11} />
          <Limb a={{ x: 180, y: 162 }} b={{ x: 158, y: 190 }} width={12} />
          <Limb a={{ x: 180, y: 162 }} b={{ x: 202, y: 190 }} width={12} />
          <Limb a={{ x: 180, y: 126 }} b={{ x: 180 + twist, y: 142 }} width={10} highlight />
          <Dumbbell p={{ x: 180 + twist, y: 142 }} size={11} />
          <MotionArrow x={180 + (t > 0.5 ? 48 : -48)} y={142} dir={t > 0.5 ? 'right' : 'left'} active />
        </g>
      );
    }

    case 'mountain-climber': {
      const kneeA = lerp(110, 210, t);
      const kneeB = lerp(210, 110, t);
      return (
        <g>
          <Floor y={204} />
          <Limb a={{ x: 222, y: 148 }} b={{ x: 222, y: 198 }} width={10} />
          <Limb a={{ x: 148, y: 156 }} b={{ x: 222, y: 148 }} width={17} color="#0F172A" />
          <ellipse cx={172} cy={160} rx={18} ry={9} fill={glowColor} />
          <Head p={{ x: 242, y: 136 }} r={11} />
          <Limb a={{ x: 148, y: 156 }} b={{ x: kneeA, y: 174 }} width={12} highlight />
          <Limb a={{ x: 148, y: 156 }} b={{ x: kneeB, y: 184 }} width={12} />
          <MotionArrow x={184} y={118} dir="right" active />
        </g>
      );
    }

    case 'neck-flexion': {
      const tilt = lerp(-12, 26, t);
      return (
        <g>
          <Floor y={204} />
          <rect x={60} y={136} width={160} height={14} rx={4} fill="#334155" />
          <rect x={80} y={150} width={10} height={54} fill="#64748B" />
          <Limb a={{ x: 96, y: 126 }} b={{ x: 212, y: 126 }} width={20} color="#0F172A" />
          <circle cx={224} cy={124} r={14} fill={glowColor} />
          <Head p={{ x: 238, y: 126 - tilt }} r={14} />
          <MotionArrow x={268} y={108} dir="up" active />
        </g>
      );
    }

    case 'squat': {
      const hip = { x: lerp(136, 174, t), y: lerp(152, 118, t) };
      const knee = { x: lerp(188, 176, t), y: lerp(156, 160, t) };
      const shoulder = { x: lerp(164, 174, t), y: lerp(96, 68, t) };
      return (
        <g>
          <Floor y={204} />
          <Limb a={hip} b={knee} width={15} highlight />
          <Limb a={knee} b={{ x: 168, y: 200 }} width={13} />
          <Limb a={hip} b={shoulder} width={18} color="#0F172A" />
          <ellipse cx={(hip.x + knee.x) / 2} cy={(hip.y + knee.y) / 2 - 4} rx={20} ry={10} fill={glowColor} />
          <Head p={{ x: shoulder.x + 2, y: shoulder.y - 16 }} r={11} />
          <BarbellPlate p={{ x: shoulder.x - 4, y: shoulder.y + 4 }} r={19} />
          <MotionArrow x={238} y={120} dir={t > 0.5 ? 'up' : 'down'} active />
        </g>
      );
    }

    case 'split-squat': {
      const drop = lerp(34, 0, t);
      const hip = { x: 174, y: 122 + drop };
      const fKnee = { x: 206, y: 156 + drop * 0.5 };
      const bKnee = { x: 146, y: 160 + drop * 0.9 };
      return (
        <g>
          <Floor y={204} />
          {/* Rear bench */}
          <rect x={68} y={154} width={48} height={10} rx={3} fill="#334155" />
          <rect x={86} y={164} width={8} height={40} fill="#64748B" />
          <Limb a={hip} b={bKnee} width={12} />
          <Limb a={bKnee} b={{ x: 96, y: 150 }} width={11} />
          <Limb a={hip} b={fKnee} width={14} highlight />
          <Limb a={fKnee} b={{ x: 208, y: 200 }} width={12} />
          <Limb a={hip} b={{ x: 180, y: 74 + drop }} width={17} color="#0F172A" />
          <circle cx={192} cy={140 + drop * 0.7} r={14} fill={glowColor} />
          <Head p={{ x: 182, y: 58 + drop }} r={11} />
          <Dumbbell p={{ x: 180, y: 136 + drop }} size={10} vertical />
          <MotionArrow x={248} y={118} dir="up" active />
        </g>
      );
    }

    case 'leg-press': {
      const knee = { x: lerp(164, 212, t), y: lerp(102, 128, t) };
      const foot = { x: lerp(218, 250, t), y: lerp(114, 92, t) };
      return (
        <g>
          <Floor y={204} />
          {/* Machine frame */}
          <line x1={120} y1={164} x2={156} y2={164} stroke="#334155" strokeWidth={12} strokeLinecap="round" />
          <line x1={122} y1={164} x2={98} y2={118} stroke="#334155" strokeWidth={12} strokeLinecap="round" />
          <line x1={218} y1={146} x2={276} y2={48} stroke="#94A3B8" strokeWidth={5} />
          <Limb a={{ x: 154, y: 156 }} b={knee} width={15} highlight />
          <Limb a={knee} b={foot} width={13} highlight />
          <ellipse cx={180} cy={128} rx={18} ry={10} fill={glowColor} />
          <Head p={{ x: 96, y: 100 }} r={11} />
          {/* Sled */}
          <g transform={`translate(${foot.x}, ${foot.y}) rotate(28)`}>
            <rect x={0} y={-24} width={12} height={48} rx={3} fill="#0F172A" />
            <BarbellPlate p={{ x: 18, y: 0 }} r={16} />
          </g>
          <MotionArrow x={256} y={146} dir="up" active />
        </g>
      );
    }

    case 'leg-extension': {
      const foot = { x: lerp(194, 248, t), y: lerp(192, 146, t) };
      return (
        <g>
          <Floor y={204} />
          <rect x={118} y={140} width={78} height={12} rx={3} fill="#334155" />
          <rect x={122} y={84} width={10} height={60} rx={3} fill="#334155" />
          <Head p={{ x: 138, y: 66 }} r={11} />
          <Limb a={{ x: 140, y: 84 }} b={{ x: 144, y: 136 }} width={18} color="#0F172A" />
          <Limb a={{ x: 144, y: 136 }} b={{ x: 196, y: 138 }} width={15} highlight />
          <ellipse cx={170} cy={132} rx={20} ry={9} fill={glowColor} />
          <Limb a={{ x: 196, y: 138 }} b={foot} width={12} highlight />
          <circle cx={foot.x} cy={foot.y} r={8} fill="#2563EB" stroke="#FFFFFF" strokeWidth={2} />
          <MotionArrow x={242} y={118} dir="up" active />
        </g>
      );
    }

    case 'leg-curl': {
      const foot = { x: lerp(124, 158, t), y: lerp(122, 82, t) };
      return (
        <g>
          <Floor y={204} />
          <rect x={118} y={136} width={120} height={12} rx={4} fill="#334155" />
          <Limb a={{ x: 230, y: 126 }} b={{ x: 170, y: 126 }} width={18} color="#0F172A" />
          <Head p={{ x: 244, y: 118 }} r={11} />
          <Limb a={{ x: 170, y: 126 }} b={{ x: 134, y: 126 }} width={15} highlight />
          <ellipse cx={154} cy={118} rx={16} ry={8} fill={glowColor} />
          <Limb a={{ x: 134, y: 126 }} b={foot} width={12} highlight />
          <circle cx={foot.x} cy={foot.y} r={8} fill="#2563EB" stroke="#FFFFFF" strokeWidth={2} />
          <MotionArrow x={100} y={96} dir="up" active />
        </g>
      );
    }

    case 'hip-thrust': {
      const hipY = lerp(180, 126, t);
      return (
        <g>
          <Floor y={204} />
          {/* Bench behind upper back */}
          <rect x={80} y={124} width={48} height={80} rx={4} fill="#334155" />
          <Limb a={{ x: 126, y: 132 }} b={{ x: 178, y: hipY }} width={18} color="#0F172A" />
          <Head p={{ x: 114, y: 112 }} r={11} />
          <circle cx={178} cy={hipY - 4} r={18} fill={glowColor} />
          <Limb a={{ x: 178, y: hipY }} b={{ x: 224, y: lerp(152, 128, t) }} width={15} highlight />
          <Limb a={{ x: 224, y: lerp(152, 128, t) }} b={{ x: 230, y: 200 }} width={13} />
          <BarbellPlate p={{ x: 178, y: hipY - 8 }} r={18} />
          <MotionArrow x={178} y={76} dir="up" active />
        </g>
      );
    }

    case 'hip-abduction':
    case 'adductor-squeeze': {
      const isAbduction = type === 'hip-abduction';
      const spread = isAbduction ? lerp(18, 62, t) : lerp(62, 16, t);
      return (
        <g>
          <Floor y={204} />
          <rect x={142} y={90} width={76} height={106} rx={14} fill="#E2E8F0" stroke="#94A3B8" strokeWidth={2} />
          <Head p={{ x: 180, y: 74 }} r={11} />
          <rect x={160} y={90} width={40} height={46} rx={10} fill="#0F172A" />
          <ellipse cx={180} cy={138} rx={32} ry={14} fill={glowColor} />
          <Limb a={{ x: 172, y: 138 }} b={{ x: 180 - spread, y: 186 }} width={14} highlight />
          <Limb a={{ x: 188, y: 138 }} b={{ x: 180 + spread, y: 186 }} width={14} highlight />
          <MotionArrow x={180 - spread - 16} y={160} dir={isAbduction ? 'left' : 'right'} active />
          <MotionArrow x={180 + spread + 16} y={160} dir={isAbduction ? 'right' : 'left'} active />
        </g>
      );
    }

    case 'calf-raise':
    case 'seated-calf-raise': {
      const lift = lerp(0, -18, t);
      const isSeated = type === 'seated-calf-raise';
      if (isSeated) {
        return (
          <g>
            <Floor y={204} />
            <rect x={110} y={138} width={66} height={12} rx={3} fill="#334155" />
            <rect x={210} y={190} width={42} height={14} rx={2} fill="#64748B" />
            <Head p={{ x: 136, y: 66 }} r={11} />
            <Limb a={{ x: 136, y: 82 }} b={{ x: 138, y: 132 }} width={18} color="#0F172A" />
            <Limb a={{ x: 138, y: 132 }} b={{ x: 218, y: 134 + lift }} width={15} />
            <Limb a={{ x: 218, y: 134 + lift }} b={{ x: 220, y: 186 + lift * 0.4 }} width={13} highlight />
            <circle cx={214} cy={166 + lift * 0.5} r={14} fill={glowColor} />
            <rect x={200} y={118 + lift} width={32} height={10} rx={3} fill="#2563EB" />
            <MotionArrow x={260} y={140} dir="up" active />
          </g>
        );
      }
      return (
        <g>
          <Floor y={204} />
          <rect x={156} y={190} width={48} height={14} rx={2} fill="#64748B" />
          <Head p={{ x: 180, y: 50 + lift }} r={11} />
          <Limb a={{ x: 180, y: 66 + lift }} b={{ x: 180, y: 120 + lift }} width={18} color="#0F172A" />
          <Limb a={{ x: 180, y: 120 + lift }} b={{ x: 180, y: 156 + lift }} width={15} />
          <Limb a={{ x: 180, y: 156 + lift }} b={{ x: 180, y: 188 + lift * 0.6 }} width={13} highlight />
          <ellipse cx={175} cy={172 + lift * 0.7} rx={12} ry={16} fill={glowColor} />
          <Dumbbell p={{ x: 162, y: 126 + lift }} size={10} vertical />
          <MotionArrow x={228} y={158} dir="up" active />
        </g>
      );
    }

    default:
      return null;
  }
};

export const AnimatedExercisePlayer: React.FC<AnimatedExercisePlayerProps> = ({
  animationType,
  exerciseName,
  targetHead,
  photo,
  compact = false
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState<0.5 | 1 | 1.5>(1);
  const [phase, setPhase] = useState(0);
  const [repCount, setRepCount] = useState(1);
  const [viewMode, setViewMode] = useState<'animation' | 'photo'>('animation');

  const lastTimeRef = useRef<number | null>(null);
  const phaseRef = useRef(0);

  useEffect(() => {
    phaseRef.current = 0;
    setPhase(0);
    setRepCount(1);
    setViewMode('animation');
  }, [animationType]);

  useEffect(() => {
    if (!isPlaying || viewMode !== 'animation') {
      lastTimeRef.current = null;
      return;
    }

    let rafId: number;
    const cycleDurationMs = 2600; // natural athletic rep tempo

    const tick = (now: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = now;
      }
      const delta = now - lastTimeRef.current;
      lastTimeRef.current = now;

      let next = phaseRef.current + (delta * speed) / cycleDurationMs;
      if (next >= 1) {
        next -= 1;
        setRepCount((r) => r + 1);
      }
      phaseRef.current = next;
      setPhase(next);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, speed, viewMode]);

  const progress = repCurve(phase);
  const isConcentric = phase < 0.45;
  const isPeak = phase >= 0.45 && phase <= 0.58;
  const phaseLabel = isPeak ? 'PEAK SQUEEZE' : isConcentric ? 'DRIVE · CONCENTRIC' : 'LOWER · ECCENTRIC';

  return (
    <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm">
      {/* Top Bar of Video Player */}
      <div className="px-3.5 py-2.5 bg-slate-900 text-white flex items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <span className="px-2 py-0.5 rounded bg-blue-600 font-mono-numbers text-[10px] font-bold tracking-wider uppercase shrink-0">
            {viewMode === 'animation' ? 'LIVE DEMO' : 'FORM PHOTO'}
          </span>
          <span className="font-semibold truncate text-slate-100">{exerciseName}</span>
        </div>

        {photo && (
          <div className="flex items-center gap-1 bg-slate-800 p-0.5 rounded-lg shrink-0">
            <button
              onClick={() => setViewMode('animation')}
              className={`px-2 py-1 rounded text-[10px] font-semibold flex items-center gap-1 transition-colors ${
                viewMode === 'animation' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              <Film className="w-3 h-3" />
              <span>Anim</span>
            </button>
            <button
              onClick={() => setViewMode('photo')}
              className={`px-2 py-1 rounded text-[10px] font-semibold flex items-center gap-1 transition-colors ${
                viewMode === 'photo' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              <ImageIcon className="w-3 h-3" />
              <span>Photo</span>
            </button>
          </div>
        )}
      </div>

      {/* Main Video / Animation Viewport */}
      {viewMode === 'photo' && photo ? (
        <div className={`relative w-full ${compact ? 'aspect-[16/10]' : 'aspect-[16/10]'} bg-slate-900 overflow-hidden`}>
          <img
            src={photo}
            alt={exerciseName}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-2.5 left-2.5 right-2.5 bg-slate-900/80 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg text-[11px] flex items-center justify-between">
            <span>Target: <strong className="text-blue-300">{targetHead}</strong></span>
          </div>
        </div>
      ) : (
        <div className="relative bg-gradient-to-b from-blue-50/70 via-white to-slate-50 border-b border-slate-200">
          {/* Subtle technical blueprint grid */}
          <svg
            viewBox="0 0 360 220"
            className={`w-full block ${compact ? 'h-48 sm:h-52' : 'h-60 sm:h-72'}`}
            role="img"
            aria-label={`Animated demonstration of ${exerciseName}`}
          >
            <defs>
              <pattern id="bp-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#DBEAFE" strokeWidth="0.7" />
              </pattern>
            </defs>
            <rect width="360" height="220" fill="url(#bp-grid)" />

            {/* Top-left subtle cue */}
            <text x={14} y={20} fill="#1E40AF" fontSize={9.5} fontWeight={700} fontFamily="JetBrains Mono">
              {phaseLabel}
            </text>
            <text x={346} y={20} textAnchor="end" fill="#475569" fontSize={9.5} fontWeight={600} fontFamily="JetBrains Mono">
              REP #{repCount}
            </text>

            {/* Kinematic Figure */}
            {renderExerciseFrame(animationType, progress, progress)}
          </svg>
        </div>
      )}

      {/* Video Player Controls Bar */}
      {viewMode === 'animation' && (
        <div className="px-3.5 py-2.5 bg-slate-50 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-8 h-8 rounded-lg bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center transition-colors"
              aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
            </button>
            <button
              onClick={() => {
                phaseRef.current = 0;
                setPhase(0);
                setRepCount(1);
                setIsPlaying(true);
              }}
              className="w-8 h-8 rounded-lg bg-white hover:bg-blue-50 border border-slate-200 text-slate-700 hover:text-blue-600 flex items-center justify-center transition-colors"
              aria-label="Restart animation"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Interactive Scrubber Bar */}
          <div className="flex-1 min-w-[100px] flex items-center gap-2">
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={phase}
              onChange={(e) => {
                const v = parseFloat(e.target.value);
                phaseRef.current = v;
                setPhase(v);
              }}
              aria-label="Scrub repetition progress"
              className="w-full accent-blue-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
            />
          </div>

          {/* Speed Selector */}
          <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-0.5">
            {([0.5, 1, 1.5] as const).map((s) => (
              <button
                key={s}
                onClick={() => setSpeed(s)}
                className={`px-2 py-0.5 rounded text-[10px] font-mono-numbers font-bold transition-colors ${
                  speed === s ? 'bg-blue-600 text-white' : 'text-slate-600 hover:text-blue-600'
                }`}
              >
                {s}×
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
