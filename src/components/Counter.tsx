import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';

// Angka yang menghitung: 60% nilai tercapai di sepertiga awal, lalu melambat dan berhenti tepat.
export const useCount = (from: number, to: number, start: number, duration: number, decimals = 0) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [start, start + duration], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const eased = 1 - Math.pow(1 - t, 2.6);
  const k = Math.pow(10, decimals);
  return Math.round((from + (to - from) * eased) * k) / k;
};

export const Counter: React.FC<{
  from?: number;
  to: number;
  start?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  style?: React.CSSProperties;
  decimals?: number;
}> = ({from = 0, to, start = 0, duration = 30, prefix = '', suffix = '', style, decimals = 0}) => {
  const v = useCount(from, to, start, duration, decimals);
  return (
    <span style={style}>
      {prefix}
      {v.toLocaleString('id-ID', {minimumFractionDigits: decimals, maximumFractionDigits: decimals})}
      {suffix}
    </span>
  );
};
