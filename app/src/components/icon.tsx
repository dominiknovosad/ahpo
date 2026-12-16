import Svg, { Circle, G, Path, Rect } from 'react-native-svg';

const paths = {
  home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
  calendar: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',
  users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-9 14-9 14 0M16 3a4 4 0 0 1 0 8M18 14c3 1 4 4 4 7',
  gear: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M5 19l3-3M16 8l3-3',
  phone: 'M5 3h4l2 6-3 2c1 3 3 5 6 6l2-3 5 2v4c-9 3-19-8-16-17z',
  accepted: 'M5 13l5 5 9-11',
  declined: 'M6 6l12 12M18 6L6 18',
  noResponse: 'M8 9c0-6 9-5 8 0-.5 3-4 3-4 6M12 19v.5',
  ringing: 'M12 6v6l4 3M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19z',
  retrying: 'M19 8a8 8 0 1 0 1 6M20 3v6h-6',
  offDuty: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M9 13l6 5M15 13l-6 5',
  withdrawn: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M9 13l6 5M15 13l-6 5',
  onDuty: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M8 15l3 3 5-5',
  navigate: 'M3 11l18-8-8 18-2-8z',
  bell: 'M5 17h14l-2-3V9A5 5 0 0 0 7 9v5zM10 20h4',
} as const;
export type IconName = keyof typeof paths;

export function Icon({ name, size = 22, color }: { name: IconName; size?: number; color: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <Path
        d={paths[name]}
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function AmbulanceIcon({
  color,
  background,
  label,
}: {
  color: string;
  background: string;
  label: string;
}) {
  return (
    <Svg width={44} height={33} viewBox="0 0 40 30" accessibilityLabel={label}>
      <Path
        fill={color}
        fillRule="evenodd"
        d="M12 1h2v4h-2zM7 3l1.5-1 2 3-1.5 1zM17.5 2l1.5 1-2 3-1.5-1zM1 8q0-2 2-2h21v3h7l6 8v7h-3a4 4 0 0 0-8 0H15a4 4 0 0 0-8 0H1zM27 11v6h7l-4-6z"
      />
      <Path d="M12 9v8M8 13h8" stroke={background} strokeWidth={3} />
      <Circle cx={11} cy={25} r={3} fill={color} />
      <Circle cx={30} cy={25} r={3} fill={color} />
    </Svg>
  );
}

const ANGLES = [0, 60, 120];

export function StarOfLife({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="-12 -12 24 24" aria-hidden>
      <G fill="#2c35b4" stroke="#fff" strokeWidth={1}>
        {ANGLES.map((a) => (
          <Rect key={a} x={-3.5} y={-11} width={7} height={22} transform={`rotate(${a})`} />
        ))}
      </G>
      <G fill="#2c35b4">
        {ANGLES.map((a) => (
          <Rect key={a} x={-3} y={-10.5} width={6} height={21} transform={`rotate(${a})`} />
        ))}
      </G>
      <Path d="M0-8V8M-2-5c5 0 5 3 2 4s-3 4 1 4" fill="none" stroke="#fff" strokeWidth={1.3} />
    </Svg>
  );
}
