'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export type GlassFoldProps = {
  /** Primary glass tint hex color (e.g. "#1E3CC8") */
  color1?: string;
  /** Background / deep shadow hex color (e.g. "#06081E") */
  color2?: string;
  /** Lit crease rim / highlight hex color (e.g. "#96D7FF") */
  color3?: string;
  /** Animation speed multiplier (default: 0.5) */
  speed?: number;
  /** Spatial zoom/scale factor of the folded glass panes (default: 1) */
  scale?: number;
  /** Film grain intensity, 0 disables grain (default: 0.12) */
  noise?: number;
  /** Pauses continuous rAF rendering (e.g. while intro overlay is active) */
  paused?: boolean;
  /** Optional className applied to the host container */
  className?: string;
  /** Optional inline styles applied to the host container */
  style?: React.CSSProperties;
};

const VERTEX_SHADER = `
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = position * 0.5 + 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  #ifdef GL_FRAGMENT_PRECISION_HIGH
  precision highp float;
  #else
  precision mediump float;
  #endif

  uniform float u_time;
  uniform vec3 u_color1;
  uniform vec3 u_color2;
  uniform vec3 u_color3;
  uniform float u_scale;
  uniform float u_noise;
  uniform vec2 u_resolution;
  varying vec2 vUv;

  float grain(vec2 st) {
    return fract(sin(dot(st, vec2(12.9898, 78.233))) * 43758.5453);
  }

  // centered coordinates, y in [-0.5, 0.5], x stretched by the aspect ratio
  vec2 centered(vec2 uv) {
    vec2 p = uv - 0.5;
    p.x *= u_resolution.x / max(u_resolution.y, 1.0);
    return p;
  }

  mat2 rot(float a) {
    float s = sin(a);
    float c = cos(a);
    return mat2(c, -s, s, c);
  }

  // panes of glass folded over each other. Each pane has one creased edge
  // that catches the light and thins out to nothing behind it; panes screen
  // over one another, so overlaps get brighter instead of darker.
  vec3 shade(vec2 uv, float time) {
    vec2 q = rot(0.6) * centered(uv) * 2.0 * u_scale;
    float t = time * 0.6;
    float pixel = 2.0 * u_scale / max(u_resolution.y, 1.0);

    vec3 color = mix(u_color2, u_color2 * 0.45, clamp(length(centered(uv)) * 1.3, 0.0, 1.0));

    for (int i = 0; i < 6; i++) {
      float fi = float(i);
      float bend = mod(fi, 2.0) * 2.0 - 1.0;

      float crease = (fi - 2.5) * 0.4
                   + 0.26 * sin(q.x * (1.05 + 0.12 * fi) + fi * 1.9 + t * (0.25 + 0.05 * fi))
                   + 0.1 * bend * q.x * q.x;
      float s = q.y - crease;
      float pane = smoothstep(-pixel, pixel, s);
      float back = max(s, 0.0);

      // thick near the crease, clear further in
      float body = exp(-back * 1.7);
      float fresnel = exp(-back * 8.0);
      // the lit edge, and a fainter line just inside it for the glass's thickness
      float rim = exp(-back * 80.0);
      float inner = exp(-pow((back - 0.045) / 0.014, 2.0));
      float bloom = exp(-abs(s) * 20.0);

      vec3 tint = mix(u_color1, u_color3, clamp(fresnel * 0.6 + 0.08 + 0.14 * sin(fi * 2.1 + q.x * 0.8 + t * 0.2), 0.0, 1.0));
      vec3 light = tint * pane * (body * 0.42 + fresnel * 0.4)
                 + u_color3 * (pane * (rim * 0.6 + inner * 0.12) + bloom * 0.1);

      // screen blend
      color += light * (1.0 - color);
    }

    return clamp(color, 0.0, 1.0);
  }

  void main() {
    vec3 color = shade(vUv, u_time);
    if (u_noise > 0.001) {
      float g = grain(vUv * 200.0 + u_time * 0.1);
      color *= 1.0 - u_noise * 0.4 + u_noise * g * 0.4;
    }
    gl_FragColor = vec4(color, 1.0);
  }
`;

function hexToVec3(hex: string): [number, number, number] {
  const cleaned = hex.replace('#', '').trim();
  const full =
    cleaned.length === 3
      ? cleaned
          .split('')
          .map((c) => c + c)
          .join('')
      : cleaned;
  const n = parseInt(full.slice(0, 6), 16);
  if (Number.isNaN(n)) return [0, 0, 0];
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

interface GLResources {
  program: WebGLProgram;
  buffer: WebGLBuffer;
  locs: {
    time: WebGLUniformLocation | null;
    color1: WebGLUniformLocation | null;
    color2: WebGLUniformLocation | null;
    color3: WebGLUniformLocation | null;
    scale: WebGLUniformLocation | null;
    noise: WebGLUniformLocation | null;
    resolution: WebGLUniformLocation | null;
  };
}

function initGL(gl: WebGLRenderingContext): GLResources | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return null;
  }

  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  gl.useProgram(program);

  const buffer = gl.createBuffer();
  if (!buffer) {
    gl.deleteProgram(program);
    return null;
  }

  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW,
  );
  const positionLoc = gl.getAttribLocation(program, 'position');
  gl.enableVertexAttribArray(positionLoc);
  gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  return {
    program,
    buffer,
    locs: {
      time: uniform('u_time'),
      color1: uniform('u_color1'),
      color2: uniform('u_color2'),
      color3: uniform('u_color3'),
      scale: uniform('u_scale'),
      noise: uniform('u_noise'),
      resolution: uniform('u_resolution'),
    },
  };
}

export function GlassFold({
  color1 = '#1E3CC8',
  color2 = '#06081E',
  color3 = '#96D7FF',
  speed = 0.5,
  scale = 1,
  noise = 0.12,
  paused = false,
  className,
  style,
}: GlassFoldProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = React.useState(false);

  const propsRef = React.useRef({
    color1,
    color2,
    color3,
    speed,
    scale,
    noise,
    paused,
  });

  const controllerRef = React.useRef<{
    syncRunState: () => void;
    drawStatic: () => void;
  } | null>(null);

  React.useEffect(() => {
    propsRef.current = { color1, color2, color3, speed, scale, noise, paused };
    controllerRef.current?.drawStatic();
    controllerRef.current?.syncRunState();
  }, [color1, color2, color3, speed, scale, noise, paused]);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      antialias: false,
      alpha: false,
      powerPreference: 'default',
    });

    if (!gl) {
      queueMicrotask(() => setFallback(true));
      return;
    }

    let resources = initGL(gl);
    if (!resources) {
      queueMicrotask(() => setFallback(true));
      return;
    }

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;
    let inViewport = true;
    let tabHidden = document.hidden;
    let contextLost = false;
    let elapsed = 0;
    let lastTime: number | null = null;
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 1024 ? 1.5 : 2);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };

    const draw = (now: number, advanceTime: boolean) => {
      if (!resources || contextLost || gl.isContextLost()) return;
      const p = propsRef.current;
      if (advanceTime && lastTime !== null) {
        elapsed += Math.min((now - lastTime) / 1000, 0.1) * p.speed;
      }
      lastTime = advanceTime ? now : null;
      resize();
      const { locs } = resources;
      gl.uniform1f(locs.time, elapsed);
      gl.uniform3fv(locs.color1, hexToVec3(p.color1));
      gl.uniform3fv(locs.color2, hexToVec3(p.color2));
      gl.uniform3fv(locs.color3, hexToVec3(p.color3));
      gl.uniform1f(locs.scale, p.scale);
      gl.uniform1f(locs.noise, p.noise);
      gl.uniform2f(locs.resolution, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const canAnimate = () =>
      !reducedMotion &&
      !propsRef.current.paused &&
      inViewport &&
      !tabHidden &&
      !contextLost;

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastTime = null;
    };

    const loop = (now: number) => {
      rafId = 0;
      if (!canAnimate()) {
        lastTime = null;
        return;
      }
      draw(now, true);
      if (canAnimate()) {
        rafId = requestAnimationFrame(loop);
      }
    };

    const syncRunState = () => {
      if (canAnimate()) {
        if (!rafId) {
          lastTime = null;
          rafId = requestAnimationFrame(loop);
        }
      } else {
        stopLoop();
      }
    };

    const drawStatic = () => {
      draw(performance.now(), false);
    };

    controllerRef.current = { syncRunState, drawStatic };

    // Always paint an initial static frame so the backdrop is ready before unpause or under reduced motion.
    drawStatic();
    syncRunState();

    const io = new IntersectionObserver(
      ([entry]) => {
        inViewport = Boolean(entry?.isIntersecting);
        syncRunState();
      },
      { threshold: 0 },
    );
    io.observe(canvas);

    const ro = new ResizeObserver(() => {
      if (!canAnimate()) {
        drawStatic();
      }
    });
    ro.observe(canvas);

    const onVisibilityChange = () => {
      tabHidden = document.hidden;
      syncRunState();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const onMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      if (reducedMotion) {
        stopLoop();
        drawStatic();
      } else {
        syncRunState();
      }
    };
    motionQuery.addEventListener('change', onMotionChange);

    const onContextLost = (event: Event) => {
      event.preventDefault();
      contextLost = true;
      stopLoop();
    };

    const onContextRestored = () => {
      contextLost = false;
      resources = initGL(gl);
      if (!resources) {
        setFallback(true);
        return;
      }
      drawStatic();
      syncRunState();
    };

    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    return () => {
      controllerRef.current = null;
      stopLoop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      motionQuery.removeEventListener('change', onMotionChange);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      if (resources && !gl.isContextLost()) {
        gl.deleteBuffer(resources.buffer);
        gl.deleteProgram(resources.program);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={cn('relative h-full w-full overflow-hidden', className)}
      style={{ backgroundColor: color2, ...style }}
    >
      {!fallback ? (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          style={{ display: 'block', width: '100%', height: '100%' }}
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(120% 80% at 22% 24%, ${color3}33 0%, transparent 56%),
              radial-gradient(100% 90% at 78% 72%, ${color1}88 0%, transparent 62%),
              linear-gradient(132deg, ${color2} 0%, ${color1}55 48%, ${color2} 100%)
            `,
          }}
        />
      )}
    </div>
  );
}

export default GlassFold;
