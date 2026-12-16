import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// One continuous swept hip roof, with raised corners and individual tile rolls.
function roofPoint(u: number, t: number) {
  const r = 0.11 + 1.54 * t;
  return new T.Vector3(
    u * r,
    3.98 - 1.08 * (1 - (1 - t) ** 2) + 0.32 * u * u * t ** 3,
    r,
  );
}
function model() {
  const red = "#be3024",
    dark = "#821e14",
    white = "#fff6df",
    gold = "#de9939";
  const parts: T.BufferGeometry[] = [];
  function add(g: T.BufferGeometry, color: string, side = 0) {
    const geom = g.index ? g.toNonIndexed() : g;
    geom.deleteAttribute("uv");
    geom.rotateY((side * Math.PI) / 2);
    const c = new T.Color(color),
      colors = new Float32Array(geom.attributes.position.count * 3);
    for (let i = 0; i < colors.length; i += 3) c.toArray(colors, i);
    geom.setAttribute("color", new T.BufferAttribute(colors, 3));
    parts.push(geom);
  }
  function trim(
    w: number,
    h: number,
    d: number,
    y: number,
    color: string,
    x = 0,
    z = 0,
    s = 0,
  ) {
    add(
      new RoundedBoxGeometry(w, h, d, 2, Math.min(0.045, h / 3)).translate(
        x,
        y,
        z,
      ),
      color,
      s,
    );
  }
  trim(2.84, 0.13, 2.84, 0.065, dark);
  trim(2.72, 0.1, 2.72, 0.18, red);
  trim(2.57, 0.14, 2.57, 0.29, white);
  trim(2.46, 0.06, 2.46, 0.38, red);
  trim(2.25, 0.04, 2.25, 0.43, dark);
  for (let s = 0; s < 4; s++) {
    trim(2.2, 1.9, 0.09, 1.77, white, 0, 1.05, s);
    if (s) trim(2.2, 0.43, 0.09, 0.63, white, 0, 1.05, s);
    else
      for (const sign of [-1, 1])
        trim(0.34, 0.45, 0.12, 0.63, white, sign * 0.91, 1.05, s);
    trim(0.19, 2.27, 0.19, 1.54, red, 1.09, 1.09, s);
    for (const y of [0.5, 2.46, 2.58])
      trim(0.26, 0.1, 0.26, y, dark, 1.09, 1.09, s);
    for (const y of [0.87, 2.44]) trim(2.16, 0.09, 0.11, y, red, 0, 1.12, s);
    add(
      new T.TorusGeometry(0.61, 0.054, 10, 72).translate(0, 1.66, 1.12),
      red,
      s,
    );
    add(
      new T.CylinderGeometry(0.6, 0.6, 0.03, 64)
        .rotateX(Math.PI / 2)
        .translate(0, 1.66, 1.104),
      "#f4cca1",
      s,
    );
    for (let i = -2; i <= 2; i++) {
      const l = 2 * Math.sqrt(0.36 - (i * 0.21) ** 2);
      trim(0.035, l, 0.044, 1.66, red, i * 0.21, 1.14, s);
      trim(l, 0.035, 0.044, 1.66 + i * 0.21, red, 0, 1.14, s);
    }
    for (let i = -5; i <= 5; i++)
      trim(0.09, 0.17, 0.48, 2.72, dark, i * 0.22, 1.25, s);
    const vertices: number[] = [];
    for (let i = 0; i < 32; i++)
      for (let j = 0; j < 24; j++) {
        const p = (a: number, b: number) =>
          roofPoint((i + a) / 16 - 1, (j + b) / 24).toArray();
        vertices.push(
          ...p(0, 0),
          ...p(0, 1),
          ...p(1, 1),
          ...p(0, 0),
          ...p(1, 1),
          ...p(1, 0),
        );
      }
    const roof = new T.BufferGeometry();
    roof.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
    roof.computeVertexNormals();
    add(roof, red, s);
    for (let i = -9; i < 9; i++) {
      const curve = new T.CatmullRomCurve3(
        Array.from({ length: 18 }, (_, j) => roofPoint(i / 9, j / 17)),
      );
      add(
        new T.TubeGeometry(curve, 24, i === -9 ? 0.067 : 0.031, 8, false),
        i === -9 ? dark : "#db4430",
        s,
      );
    }
    const lip = new T.CatmullRomCurve3(
      Array.from({ length: 25 }, (_, j) => roofPoint(j / 12 - 1, 1)),
    );
    add(new T.TubeGeometry(lip, 40, 0.065, 10, false), dark, s);
  }
  trim(2.7, 0.15, 2.7, 2.61, red);
  trim(2.96, 0.14, 2.96, 2.83, red);
  add(
    new T.LatheGeometry(
      [
        [0, 3.91],
        [0.24, 3.91],
        [0.24, 4],
        [0.14, 4.04],
        [0.18, 4.11],
        [0.11, 4.2],
        [0, 4.36],
      ].map(([x, y]) => new T.Vector2(x, y)),
      40,
    ),
    gold,
  );
  return mergeGeometries(parts).translate(0, -2.16, 0);
}
type Controls = {
  progress: number;
  playing: boolean;
  update: (value: number) => void;
};
function Print({ progress, playing, update }: Controls) {
  const geometry = useMemo(() => model(), []);
  const group = useRef<T.Group>(null);
  const height = useRef({ value: 3 });
  const material = useMemo(() => {
    const mat = new T.MeshStandardMaterial({
      vertexColors: true,
      side: T.DoubleSide,
      roughness: 0.52,
    });
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.heightLimit = height.current;
      shader.vertexShader =
        "varying float layer;\n" +
        shader.vertexShader.replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\nlayer=position.y;",
        );
      shader.fragmentShader =
        "varying float layer; uniform float heightLimit;\n" +
        shader.fragmentShader.replace(
          "#include <color_fragment>",
          `#include <color_fragment>
 if(layer>heightLimit)discard;
 diffuseColor.rgb*=.974+.026*cos(layer*310.);
 if(heightLimit-layer<.021)diffuseColor.rgb+=vec3(.35,.15,.035);`,
        );
    };
    return mat;
  }, []);
  useFrame((_, dt) => {
    if (playing) update(Math.min(1, progress + Math.min(dt, 0.1) / 12));
    height.current.value = -2.16 + Math.floor(progress * 220) * 0.02;
    group.current!.rotation.y = -0.51 + 0.32 * Math.sin(progress * Math.PI);
  });
  return (
    <group ref={group}>
      <mesh geometry={geometry} material={material} />
    </group>
  );
}
export default function Pavilion(props: Controls & { failed: () => void }) {
  return (
    <Canvas
      dpr={[1, 1.6]}
      frameloop={props.playing ? "always" : "demand"}
      camera={{ position: [0, 2.95, 9.5], fov: 36 }}
      onCreated={({ gl }) =>
        gl.domElement.addEventListener("webglcontextlost", props.failed, {
          once: true,
        })
      }
    >
      <hemisphereLight args={["#fff9ef", "#e4baa2", 1.6]} />
      <directionalLight position={[4, 6, 5]} intensity={2.25} />
      <directionalLight position={[-3, 4, -4]} intensity={2.8} />
      <Print {...props} />
    </Canvas>
  );
}
