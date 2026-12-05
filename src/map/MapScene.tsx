import React, {useMemo} from 'react';
import {AbsoluteFill, interpolate, Easing, useCurrentFrame, useVideoConfig} from 'remotion';
import {geoArea, geoMercator, geoPath, geoGraticule10} from 'd3-geo';
import {feature} from 'topojson-client';
import type {Topology, GeometryCollection} from 'topojson-specification';
import land10m from 'world-atlas/land-10m.json';
import {C, FONT} from '../theme';

export type LonLat = [number, number];

export type Pin = {
  at: LonLat;
  label?: string;
  appear: number; // frame
  color?: string;
  side?: 'right' | 'left' | 'top' | 'bottom';
  big?: boolean;
};

export type Route = {
  points: LonLat[]; // minimal 2 titik
  start: number;
  duration: number;
  color?: string;
  width?: number;
  bend?: number; // lengkung untuk rute 2 titik (0 = lurus)
  dashed?: boolean;
  arrow?: boolean;
};

export type Area = {polygon: LonLat[]; color: string; appear: number; opacity?: number};
export type SeaLabel = {at: LonLat; text: string};

export type Camera = {
  from: {center: LonLat; zoom: number};
  to: {center: LonLat; zoom: number};
  start: number;
  end: number;
  ease?: 'creep' | 'settle';
};

type Props = {
  center: LonLat; // pusat proyeksi dasar
  scale: number; // skala Mercator dasar (makin besar makin dekat)
  camera?: Camera;
  pins?: Pin[];
  routes?: Route[];
  areas?: Area[];
  seaLabels?: SeaLabel[];
  dark?: boolean;
};

const landTopo = land10m as unknown as Topology<{land: GeometryCollection}>;
// Dibuang: Antartika (meluas tak hingga di Mercator) dan poligon mini yang arah putarnya terbalik
// (luasnya terbaca 'seluruh bola' sehingga menutupi laut).
const LAND_RAW = feature(landTopo, landTopo.objects.land) as unknown as GeoJSON.FeatureCollection<GeoJSON.MultiPolygon | GeoJSON.Polygon>;
const LAND: GeoJSON.FeatureCollection = {
  type: 'FeatureCollection',
  features: LAND_RAW.features.map((f) => {
    const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
    const kept = polys.filter(
      (poly) => Math.min(...poly[0].map((c) => c[1])) > -60 && geoArea({type: 'Polygon', coordinates: poly}) < 2 * Math.PI,
    );
    return {...f, geometry: {type: 'MultiPolygon', coordinates: kept}};
  }),
};

// Titik-titik halus sepanjang rute (bezier kuadrat untuk 2 titik, Catmull-Rom untuk lebih).
const sampleRoute = (pts: [number, number][], bend: number, n = 80): [number, number][] => {
  if (pts.length === 2) {
    const [a, b] = pts;
    const mx = (a[0] + b[0]) / 2;
    const my = (a[1] + b[1]) / 2;
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const cx = mx - dy * bend;
    const cy = my + dx * bend;
    return Array.from({length: n + 1}, (_, i) => {
      const t = i / n;
      return [
        (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * cx + t * t * b[0],
        (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * cy + t * t * b[1],
      ];
    });
  }
  const out: [number, number][] = [];
  const P = [pts[0], ...pts, pts[pts.length - 1]];
  const seg = Math.ceil(n / (pts.length - 1));
  for (let i = 1; i < P.length - 2; i++) {
    const [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
    for (let j = 0; j < seg; j++) {
      const t = j / seg;
      const t2 = t * t;
      const t3 = t2 * t;
      const f = (k: 0 | 1) =>
        0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3);
      out.push([f(0), f(1)]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
};

export const MapScene: React.FC<Props> = ({center, scale, camera, pins = [], routes = [], areas = [], seaLabels = [], dark = false}) => {
  const frame = useCurrentFrame();
  const {width: w, height: h} = useVideoConfig();
  const base = Math.min(w, h);

  const projection = useMemo(
    () =>
      geoMercator()
        .center(center)
        .scale(scale)
        .translate([w / 2, h / 2])
        .clipExtent([
          [-w * 1.5, -h * 1.5],
          [w * 2.5, h * 2.5],
        ]),
    [center, scale, w, h],
  );
  const pathGen = useMemo(() => geoPath(projection), [projection]);
  const landD = useMemo(() => pathGen(LAND) ?? '', [pathGen]);
  const gratD = useMemo(() => pathGen(geoGraticule10()) ?? '', [pathGen]);

  // Kamera: zoom & fokus diinterpolasi; satu gerakan mulus.
  let zoom = 1;
  let focus: [number, number] = [w / 2, h / 2];
  if (camera) {
    const t = interpolate(frame, [camera.start, camera.end], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: camera.ease === 'settle' ? Easing.out(Easing.cubic) : Easing.inOut(Easing.sin),
    });
    const fa = projection(camera.from.center) ?? [w / 2, h / 2];
    const fb = projection(camera.to.center) ?? [w / 2, h / 2];
    // Zoom diinterpolasi secara logaritmik agar terasa konstan.
    zoom = Math.exp(Math.log(camera.from.zoom) + (Math.log(camera.to.zoom) - Math.log(camera.from.zoom)) * t);
    focus = [fa[0] + (fb[0] - fa[0]) * t, fa[1] + (fb[1] - fa[1]) * t];
  }
  const toScreen = (ll: LonLat): [number, number] => {
    const p = projection(ll) ?? [0, 0];
    return [(p[0] - focus[0]) * zoom + w / 2, (p[1] - focus[1]) * zoom + h / 2];
  };
  const groupTransform = `translate(${w / 2} ${h / 2}) scale(${zoom}) translate(${-focus[0]} ${-focus[1]})`;

  const sea = dark ? C.seaDark : C.seaLight;
  const landFill = dark ? '#3B3427' : C.parchment;
  const ink = dark ? '#0B0B0B' : C.ink;
  const labelColor = dark ? C.cream : C.ink;
  const halo = dark ? 'rgba(0,0,0,0.85)' : C.parchment;

  return (
    <AbsoluteFill style={{backgroundColor: sea}}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
        <defs>
          <filter id="paper" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={7} result="n" />
            <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.10 0" />
            <feComposite in2="SourceGraphic" operator="in" />
          </filter>
        </defs>
        <g transform={groupTransform}>
          <path d={gratD} fill="none" stroke={dark ? '#ffffff' : '#ffffff'} strokeOpacity={dark ? 0.05 : 0.25} strokeWidth={1} vectorEffect="non-scaling-stroke" />
          {/* bayangan daratan agar terasa seperti kertas */}
          <path d={landD} fill="rgba(0,0,0,0.18)" transform={`translate(${4 / zoom} ${5 / zoom})`} />
          <path d={landD} fill={landFill} stroke={ink} strokeWidth={2.5} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          <path d={landD} fill="#000" filter="url(#paper)" />
        </g>

        {areas.map((a, i) => {
          const o = interpolate(frame, [a.appear, a.appear + 12], [0, a.opacity ?? 0.45], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          const d = a.polygon.map((ll, j) => `${j ? 'L' : 'M'}${toScreen(ll).join(' ')}`).join(' ') + 'Z';
          return <path key={i} d={d} fill={a.color} fillOpacity={o} stroke={a.color} strokeOpacity={o * 1.6} strokeWidth={3} strokeDasharray="10 8" />;
        })}

        {seaLabels.map((s, i) => {
          const [x, y] = toScreen(s.at);
          return (
            <text key={i} x={x} y={y} textAnchor="middle" fontFamily={FONT.title} fontSize={base * 0.028} letterSpacing={base * 0.008} fill={dark ? '#8FA6B8' : '#4E6B7C'} fontStyle="italic">
              {s.text}
            </text>
          );
        })}

        {routes.map((r, i) => {
          const pts = r.points.map(toScreen);
          const samples = sampleRoute(pts, r.bend ?? 0.18);
          const prog = interpolate(frame, [r.start, r.start + r.duration], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.inOut(Easing.quad),
          });
          if (prog <= 0) return null;
          const k = Math.max(2, Math.round(prog * (samples.length - 1)) + 1);
          const part = samples.slice(0, k);
          const d = part.map((p, j) => `${j ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ');
          const color = r.color ?? C.gold;
          const sw = (r.width ?? 7) * (base / 1080);
          const tip = part[part.length - 1];
          const prev = part[Math.max(0, part.length - 4)];
          const ang = Math.atan2(tip[1] - prev[1], tip[0] - prev[0]);
          const ah = sw * 3.2;
          return (
            <g key={i}>
              <path d={d} fill="none" stroke={ink} strokeWidth={sw + 5} strokeLinecap="round" strokeLinejoin="round" opacity={0.6} />
              <path d={d} fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={r.dashed ? `${sw * 2} ${sw * 1.6}` : undefined} />
              {r.arrow !== false ? (
                <polygon
                  points={`${tip[0] + Math.cos(ang) * ah},${tip[1] + Math.sin(ang) * ah} ${tip[0] + Math.cos(ang + 2.4) * ah},${tip[1] + Math.sin(ang + 2.4) * ah} ${tip[0] + Math.cos(ang - 2.4) * ah},${tip[1] + Math.sin(ang - 2.4) * ah}`}
                  fill={color}
                  stroke={ink}
                  strokeWidth={3}
                />
              ) : null}
            </g>
          );
        })}

        {pins.map((p, i) => {
          const t = frame - p.appear;
          if (t < 0) return null;
          const [x, y] = toScreen(p.at);
          // Pin jatuh dari atas (6 frame) lalu cincin mengembang sekali.
          const drop = interpolate(t, [0, 6], [-base * 0.06, 0], {extrapolateRight: 'clamp', easing: Easing.in(Easing.quad)});
          const ring = interpolate(t, [6, 22], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          const r = (p.big ? 0.016 : 0.011) * base;
          const color = p.color ?? C.conflict;
          const fs = (p.big ? 0.036 : 0.028) * base;
          const side = p.side ?? 'right';
          const lx = side === 'right' ? x + r * 2.2 : side === 'left' ? x - r * 2.2 : x;
          const ly = side === 'top' ? y - r * 2.4 : side === 'bottom' ? y + r * 2.4 + fs * 0.8 : y + fs * 0.35;
          const anchor = side === 'right' ? 'start' : side === 'left' ? 'end' : 'middle';
          const lo = interpolate(t, [4, 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          return (
            <g key={i}>
              {ring > 0 && ring < 1 ? <circle cx={x} cy={y} r={r * (1 + ring * 3)} fill="none" stroke={color} strokeWidth={3} opacity={1 - ring} /> : null}
              <circle cx={x} cy={y + drop} r={r} fill={color} stroke={ink} strokeWidth={3.5} />
              {p.label ? (
                <text
                  x={lx}
                  y={ly}
                  textAnchor={anchor}
                  fontFamily={FONT.ui}
                  fontWeight={700}
                  fontSize={fs}
                  letterSpacing={fs * 0.06}
                  fill={labelColor}
                  stroke={halo}
                  strokeWidth={fs * 0.22}
                  paintOrder="stroke"
                  opacity={lo}
                >
                  {p.label}
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
