"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { useMotionOk } from "./use-motion-ok";

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 res;
uniform float t;
uniform vec2 mouse;
uniform vec3 base;
uniform vec3 sheen;

// folds of cloth: a few warped sine waves
float height(vec2 p){
  p.x += 0.35 * sin(p.y * 1.7 + t * 0.35);
  p.y += 0.25 * sin(p.x * 2.1 - t * 0.28);
  float h = sin(p.x * 3.2 + p.y * 1.4 + t * 0.55);
  h += 0.55 * sin(p.x * 1.3 - p.y * 3.4 - t * 0.4 + h);
  h += 0.22 * sin((p.x + p.y) * 6.0 + h * 1.6 + t * 0.3);
  return h;
}

void main(){
  vec2 uv = gl_FragCoord.xy / res;
  vec2 p = (uv - 0.5) * vec2(res.x / res.y, 1.0) * 2.6;
  p += (mouse - 0.5) * 0.35;
  float e = 0.012;
  float h = height(p);
  vec3 n = normalize(vec3(h - height(p + vec2(e, 0.0)), h - height(p + vec2(0.0, e)), e * 3.2));
  vec3 l = normalize(vec3(-0.5, 0.7, 0.55));
  float diff = max(dot(n, l), 0.0);
  float spec = pow(max(dot(reflect(-l, n), vec3(0.0, 0.0, 1.0)), 0.0), 10.0);
  // narrow bands along each fold are what make it read as fabric rather than fog
  float fold = pow(0.5 + 0.5 * sin(h * 4.5), 4.0);
  vec3 col = mix(base, sheen, clamp(fold * 0.13 + diff * 0.06 + spec * 0.16, 0.0, 1.0));
  // fade into the page above and below
  float fade = smoothstep(0.0, 0.2, uv.y) * smoothstep(1.0, 0.8, uv.y);
  gl_FragColor = vec4(mix(base, col, fade), 1.0);
}`;

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.trim().replace("#", ""), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

/** Slow flowing silk behind a section. Renders only while on screen. */
export function Silk() {
  const ref = React.useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const ok = useMotionOk();

  React.useEffect(() => {
    const canvas = ref.current;
    if (!ok || !canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false });
    if (!gl) return;

    const shader = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (name: string) => gl.getUniformLocation(prog, name);
    const uRes = u("res");
    const uT = u("t");
    const uMouse = u("mouse");
    const uBase = u("base");
    const uSheen = u("sheen");

    let raf = 0;
    let visible = false;
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

    const readColors = () => {
      const css = getComputedStyle(document.documentElement);
      gl.uniform3fv(uBase, hexToRgb(css.getPropertyValue("--background")));
      gl.uniform3fv(uSheen, hexToRgb(css.getPropertyValue("--accent")));
    };
    // next-themes swaps the class after this effect, so read a frame later
    const colorFrame = requestAnimationFrame(readColors);
    readColors();

    const draw = (ms: number) => {
      // half resolution: silk is soft, and this keeps the GPU cool
      const w = Math.max(1, Math.round(canvas.clientWidth / 2));
      const h = Math.max(1, Math.round(canvas.clientHeight / 2));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      gl.uniform2f(uRes, w, h);
      gl.uniform1f(uT, ms / 1000);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (visible) raf = requestAnimationFrame(draw);
    };

    const obs = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(draw);
    });
    obs.observe(canvas);

    const move = (e: PointerEvent) => {
      mouse.tx = e.clientX / window.innerWidth;
      mouse.ty = 1 - e.clientY / window.innerHeight;
    };
    window.addEventListener("pointermove", move, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(colorFrame);
      obs.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, [ok, resolvedTheme]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />;
}
