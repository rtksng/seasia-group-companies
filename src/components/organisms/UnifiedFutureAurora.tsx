"use client";

import { Mesh, Program, Renderer, Triangle } from "ogl";
import { useEffect, useRef } from "react";

const VERTEX_SHADER = `#version 300 es
in vec2 position;

void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform float uTime;
uniform float uAmplitude;
uniform vec3 uColorStops[3];
uniform vec2 uResolution;
uniform float uBlend;

out vec4 fragColor;

vec3 permute(vec3 x) {
  return mod(((x * 34.0) + 1.0) * x, 289.0);
}

float snoise(vec2 v) {
  const vec4 C = vec4(
    0.211324865405187,
    0.366025403784439,
    -0.577350269189626,
    0.024390243902439
  );
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);

  vec3 p = permute(
    permute(i.y + vec3(0.0, i1.y, 1.0))
    + i.x + vec3(0.0, i1.x, 1.0)
  );

  vec3 m = max(
    0.5 - vec3(
      dot(x0, x0),
      dot(x12.xy, x12.xy),
      dot(x12.zw, x12.zw)
    ),
    0.0
  );
  m = m * m;
  m = m * m;

  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);

  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

struct ColorStop {
  vec3 color;
  float position;
};

#define COLOR_RAMP(colors, factor, finalColor) { \
  int index = 0; \
  for (int i = 0; i < 2; i++) { \
    ColorStop currentColor = colors[i]; \
    bool isInBetween = currentColor.position <= factor; \
    index = int(mix(float(index), float(i), float(isInBetween))); \
  } \
  ColorStop currentColor = colors[index]; \
  ColorStop nextColor = colors[index + 1]; \
  float range = nextColor.position - currentColor.position; \
  float lerpFactor = (factor - currentColor.position) / range; \
  finalColor = mix(currentColor.color, nextColor.color, lerpFactor); \
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;

  ColorStop colors[3];
  colors[0] = ColorStop(uColorStops[0], 0.0);
  colors[1] = ColorStop(uColorStops[1], 0.5);
  colors[2] = ColorStop(uColorStops[2], 1.0);

  vec3 rampColor;
  COLOR_RAMP(colors, uv.x, rampColor);

  float height = snoise(vec2(uv.x * 2.0 + uTime * 0.1, uTime * 0.25)) * 0.5 * uAmplitude;
  height = exp(height);
  height = (uv.y * 2.0 - height + 0.2);
  float intensity = 0.6 * height;

  float midPoint = 0.20;
  float auroraAlpha = smoothstep(midPoint - uBlend * 0.5, midPoint + uBlend * 0.5, intensity);

  float waveStrength = clamp(auroraAlpha * max(intensity, 0.0), 0.0, 1.0);
  vec3 pastelColor = mix(vec3(1.0), rampColor, 0.86);
  vec3 finalColor = mix(vec3(1.0), pastelColor, waveStrength);

  fragColor = vec4(finalColor, 1.0);
}
`;

const THEME_COLOR_STOPS = ["#0F4EA0", "#1C63B4", "#479FA5"];

type AuroraProps = {
  amplitude?: number;
  blend?: number;
  className?: string;
  colorStops?: string[];
  speed?: number;
  time?: number;
};

function hexToRgbStop(hex: string, fallback: [number, number, number]) {
  const value = hex.trim().replace(/^#/, "");
  const normalized =
    value.length === 3
      ? value
          .split("")
          .map((char) => `${char}${char}`)
          .join("")
      : value.length === 6
        ? value
        : "";

  if (!/^[a-f\d]{6}$/i.test(normalized)) {
    return fallback;
  }

  return [
    parseInt(normalized.slice(0, 2), 16) / 255,
    parseInt(normalized.slice(2, 4), 16) / 255,
    parseInt(normalized.slice(4, 6), 16) / 255,
  ] satisfies [number, number, number];
}

function getColorStopValues(colorStops: string[]) {
  const stops = colorStops.length >= 3 ? colorStops : THEME_COLOR_STOPS;

  return stops.slice(0, 3).map((hex, index) =>
    hexToRgbStop(hex, hexToRgbStop(THEME_COLOR_STOPS[index], [0, 0, 0]))
  );
}

function Aurora({
  amplitude = 1,
  blend = 0.5,
  className = "",
  colorStops = THEME_COLOR_STOPS,
  speed = 1,
  time,
}: AuroraProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const propsRef = useRef({
    amplitude,
    blend,
    colorStops,
    speed,
    time,
  });

  useEffect(() => {
    propsRef.current = {
      amplitude,
      blend,
      colorStops,
      speed,
      time,
    };
  }, [amplitude, blend, colorStops, speed, time]);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) {
      return;
    }

    const renderer = new Renderer({
      alpha: false,
      antialias: true,
    });
    const gl = renderer.gl;

    gl.clearColor(1, 1, 1, 1);
    gl.disable(gl.BLEND);

    Object.assign(gl.canvas.style, {
      backgroundColor: "white",
      height: "100%",
      inset: "0",
      pointerEvents: "none",
      position: "absolute",
      width: "100%",
    });

    let program: Program | undefined;

    const resize = () => {
      const width = container.offsetWidth;
      const height = container.offsetHeight;

      if (width === 0 || height === 0) {
        return;
      }

      renderer.setSize(width, height);

      if (program) {
        program.uniforms.uResolution.value = [width, height];
      }
    };

    const geometry = new Triangle(gl);
    if (geometry.attributes.uv) {
      delete geometry.attributes.uv;
    }

    program = new Program(gl, {
      fragment: FRAGMENT_SHADER,
      uniforms: {
        uAmplitude: { value: propsRef.current.amplitude },
        uBlend: { value: propsRef.current.blend },
        uColorStops: { value: getColorStopValues(propsRef.current.colorStops) },
        uResolution: { value: [container.offsetWidth, container.offsetHeight] },
        uTime: { value: 0 },
      },
      vertex: VERTEX_SHADER,
    });

    const mesh = new Mesh(gl, { geometry, program });
    container.appendChild(gl.canvas);

    const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animationFrame = 0;

    const renderFrame = (timestamp: number) => {
      if (!program) {
        return;
      }

      const currentProps = propsRef.current;
      const currentTime = currentProps.time ?? timestamp * 0.01;

      program.uniforms.uTime.value = currentTime * currentProps.speed * 0.1;
      program.uniforms.uAmplitude.value = currentProps.amplitude;
      program.uniforms.uBlend.value = currentProps.blend;
      program.uniforms.uColorStops.value = getColorStopValues(currentProps.colorStops);

      renderer.render({ scene: mesh });

      if (!reduceMotionQuery.matches) {
        animationFrame = requestAnimationFrame(renderFrame);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    animationFrame = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);

      if (gl.canvas.parentNode === container) {
        container.removeChild(gl.canvas);
      }

      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return <div className={`h-full w-full ${className}`} ref={containerRef} />;
}

export default function UnifiedFutureAurora() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-80"
    >
      <Aurora
        amplitude={1}
        blend={0.5}
        colorStops={THEME_COLOR_STOPS}
        speed={1}
      />
    </div>
  );
}
