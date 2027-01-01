interface WaveDividerProps {
  topBg: string;
  bottomColor: string;
  variant?: 'gentle' | 'hill' | 'arch' | 'soft';
  flip?: boolean;
}

export function WaveDivider({
  topBg,
  bottomColor,
  variant = 'gentle',
  flip = false,
}: WaveDividerProps) {
  const paths: Record<string, string> = {
    gentle:
      'M0,48 C240,104 480,0 720,44 C960,88 1200,12 1440,50 L1440,120 L0,120 Z',
    hill:
      'M0,74 C180,26 420,10 680,46 C960,86 1220,24 1440,62 L1440,120 L0,120 Z',
    arch:
      'M0,26 Q360,116 720,56 T1440,36 L1440,120 L0,120 Z',
    soft:
      'M0,64 C320,8 620,98 960,38 C1180,0 1320,38 1440,52 L1440,120 L0,120 Z',
  };

  return (
    <div
      className="no-print w-full overflow-hidden leading-[0] -mb-px select-none"
      style={{ backgroundColor: topBg }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className={`block w-full h-10 sm:h-14 md:h-[72px] ${flip ? 'scale-x-[-1]' : ''}`}
      >
        <path d={paths[variant]} fill={bottomColor} />
      </svg>
    </div>
  );
}
