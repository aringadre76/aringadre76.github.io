/*
	Installed from https://reactbits.dev/ts/default/
*/

import React, {
  type CSSProperties,
  type PropsWithChildren,
  useId,
  useLayoutEffect,
  useRef,
} from "react";

import "./ElectricBorder.css";

type ElectricBorderProps = PropsWithChildren<{
  color?: string;
  speed?: number;
  chaos?: number;
  thickness?: number;
  className?: string;
  style?: CSSProperties;
}>;

const ElectricBorder: React.FC<ElectricBorderProps> = ({
  children,
  color = "#5227FF",
  speed = 1,
  chaos = 0.5,
  thickness = 1,
  className,
  style,
}: ElectricBorderProps) => {
  const rawId = useId().replace(/[:]/g, "");
  const filterId = `turbulent-displace-${rawId}`;
  const svgRef = useRef<SVGSVGElement | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const duration = `${Math.max(0.001, 6 / (speed || 1))}s`;

  useLayoutEffect(() => {
    const svg = svgRef.current;
    const host = rootRef.current;
    if (!svg || !host) return;

    const dx = svg.querySelectorAll<SVGAnimateElement>(
      'feOffset > animate[attributeName="dx"]',
    );
    const dy = svg.querySelectorAll<SVGAnimateElement>(
      'feOffset > animate[attributeName="dy"]',
    );
    if (dx.length < 2 || dy.length < 2) return;

    let frame: number | undefined;
    const updateAnim = () => {
      const bounds = host.getBoundingClientRect();
      const width = Math.max(1, Math.round(host.clientWidth || bounds.width));
      const height = Math.max(1, Math.round(host.clientHeight || bounds.height));
      dx[0].setAttribute("values", `${width}; 0`);
      dx[1].setAttribute("values", `0; -${width}`);
      dy[0].setAttribute("values", `${height}; 0`);
      dy[1].setAttribute("values", `0; -${height}`);

      if (frame !== undefined) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        frame = undefined;
        for (const animation of [...dx, ...dy]) {
          animation.beginElement?.();
        }
      });
    };

    const observer = new ResizeObserver(updateAnim);
    observer.observe(host);
    updateAnim();
    return () => {
      observer.disconnect();
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, [duration]);

  const vars = {
    "--electric-border-color": color,
    "--eb-border-width": `${thickness}px`,
  };

  return (
    <div
      ref={rootRef}
      className={`electric-border ${className ?? ""}`}
      style={{ ...vars, ...style }}
    >
      <svg ref={svgRef} className="eb-svg" aria-hidden focusable="false">
        <defs>
          <filter
            id={filterId}
            colorInterpolationFilters="sRGB"
            x="-200%"
            y="-200%"
            width="500%"
            height="500%"
          >
            <feTurbulence
              type="turbulence"
              baseFrequency="0.02"
              numOctaves="10"
              result="noise1"
              seed="1"
            />
            <feOffset in="noise1" dx="0" dy="0" result="offsetNoise1">
              <animate
                attributeName="dy"
                values="700; 0"
                dur={duration}
                repeatCount="indefinite"
                calcMode="linear"
              />
            </feOffset>

            <feTurbulence
              type="turbulence"
              baseFrequency="0.02"
              numOctaves="10"
              result="noise2"
              seed="1"
            />
            <feOffset in="noise2" dx="0" dy="0" result="offsetNoise2">
              <animate
                attributeName="dy"
                values="0; -700"
                dur={duration}
                repeatCount="indefinite"
                calcMode="linear"
              />
            </feOffset>

            <feTurbulence
              type="turbulence"
              baseFrequency="0.02"
              numOctaves="10"
              result="noise1"
              seed="2"
            />
            <feOffset in="noise1" dx="0" dy="0" result="offsetNoise3">
              <animate
                attributeName="dx"
                values="490; 0"
                dur={duration}
                repeatCount="indefinite"
                calcMode="linear"
              />
            </feOffset>

            <feTurbulence
              type="turbulence"
              baseFrequency="0.02"
              numOctaves="10"
              result="noise2"
              seed="2"
            />
            <feOffset in="noise2" dx="0" dy="0" result="offsetNoise4">
              <animate
                attributeName="dx"
                values="0; -490"
                dur={duration}
                repeatCount="indefinite"
                calcMode="linear"
              />
            </feOffset>

            <feComposite in="offsetNoise1" in2="offsetNoise2" result="part1" />
            <feComposite in="offsetNoise3" in2="offsetNoise4" result="part2" />
            <feBlend
              in="part1"
              in2="part2"
              mode="color-dodge"
              result="combinedNoise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="combinedNoise"
              scale={30 * (chaos || 1)}
              xChannelSelector="R"
              yChannelSelector="B"
            />
          </filter>
        </defs>
      </svg>

      <div className="eb-layers">
        <div className="eb-stroke" style={{ filter: `url(#${filterId})` }} />
        <div className="eb-glow-1" />
        <div className="eb-glow-2" />
        <div className="eb-background-glow" />
      </div>

      <div className="eb-content">{children}</div>
    </div>
  );
};

export default ElectricBorder;
