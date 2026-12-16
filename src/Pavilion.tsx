import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// Photo 8 shows a square carousel with an offset window on each face.
// Dimensions are relative to the width of the base, not manufacturing dimensions.
function roofPoint(u: number, t: number) {
  const r = 0.49 + 1.32 * t;
  return new T.Vector3(r * u, 3.98 - 0.78 * Math.pow(t, 0.52), r);
}
function model(loaded: boolean) {
  const red = "#d52218",
    white = "#fff9f0";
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
    rotation = 0,
  ) {
    add(
      new RoundedBoxGeometry(w, h, d, 1, Math.min(0.018, h / 4, d / 4, w / 4))
        .rotateZ(rotation)
        .translate(x, y, z),
      color,
      s,
    );
  }
  if (!loaded) {
    add(
      new T.CylinderGeometry(1.34, 1.34, 0.14, 80).translate(0, 0.07, 0),
      white,
    );
    trim(3.12, 0.13, 3.12, 0.205, white);
    trim(3.62, 0.16, 3.62, 3.12, red);
    trim(1.01, 0.07, 1.01, 3.98, red);
    add(
      new T.LatheGeometry(
        [
          [0, 4],
          [0.125, 4],
          [0.13, 4.07],
          [0.174, 4.15],
          [0.175, 4.17],
          [0.12, 4.22],
          [0.06, 4.29],
          [0.013, 4.38],
          [0, 4.39],
        ].map(([x, y]) => new T.Vector2(x, y)),
        48,
      ),
      white,
    );
  }
  for (let s = 0; s < 4; s++) {
    if (loaded) {
      const colour = ["#f8f2de", "#e3a23d", "#e9edcd", "#fff3d3"][s];
      for (let j = 0; j < 14; j++) {
        const y = 0.32 + j * 0.094;
        trim(1.11, 0.079, 1.14, y, colour, -0.77, 0.87, s);
        trim(1.12, 0.014, 0.08, y, colour, -0.77, 1.46, s);
      }
      trim(0.99, 1.35, 0.04, 0.987, "#f9f0d7", 0.63, 1.558, s);
      trim(
        0.87,
        1.17,
        0.02,
        0.99,
        s % 2 ? "#e7ab37" : "#a7b768",
        0.63,
        1.59,
        s,
      );
      trim(0.67, 0.46, 0.02, 1.02, "#fff6dc", 0.63, 1.609, s);
      for (let k = 0; k < 3; k++)
        trim(
          0.36 + 0.08 * (k % 2),
          0.022,
          0.009,
          0.95 + 0.064 * k,
          "#645539",
          0.63,
          1.625,
          s,
        );
      continue;
    }
    // Open side channel with a radiused lip at the foot.
    trim(1.84, 2.77, 0.105, 1.655, white, 0.6, 1.463, s);
    trim(0.105, 2.77, 1.42, 1.655, white, -0.275, 0.72, s);
    trim(0.22, 2.77, 0.11, 1.655, white, -1.41, 1.46, s);
    const lip = new T.Shape();
    lip.moveTo(0, 0);
    lip.lineTo(0.18, 0);
    lip.quadraticCurveTo(0.02, 0.07, 0, 0.37);
    lip.closePath();
    add(
      new T.ExtrudeGeometry(lip, {
        depth: 0.095,
        bevelEnabled: false,
      }).translate(-1.305, 0.27, 1.41),
      white,
      s,
    );
    for (const x of [0.065, 1.195])
      trim(0.104, 1.57, 0.14, 1.055, red, x, 1.57, s);
    // Raised plaque and slab-serif TEA lettering.
    for (const x of [0.2, 1.06])
      trim(0.042, 0.72, 0.036, 2.51, red, x, 1.535, s);
    for (const y of [2.17, 2.85])
      trim(0.89, 0.042, 0.036, y, red, 0.63, 1.535, s);
    function stroke(x: number, y: number, w: number, h: number, a = 0) {
      trim(w, h, 0.04, 2.51 + y, red, x, 1.54, s, a);
    }
    stroke(0.402, 0, 0.049, 0.32);
    stroke(0.402, 0.14, 0.19, 0.05);
    stroke(0.402, -0.14, 0.11, 0.04);
    stroke(0.56, 0, 0.049, 0.32);
    for (const y of [-0.14, 0, 0.14])
      stroke(0.615, y, y === 0 ? 0.12 : 0.16, 0.044);
    stroke(0.774, 0, 0.047, 0.33, -0.26);
    stroke(0.858, 0, 0.047, 0.33, 0.26);
    stroke(0.816, -0.045, 0.127, 0.039);
    const vertices: number[] = [];
    for (let i = 0; i < 16; i++)
      for (let j = 0; j < 28; j++) {
        const p = (a: number, b: number) =>
          roofPoint((i + a) / 8 - 1, ((j + b) / 28) ** 2).toArray();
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
    for (let i = -21; i < 21; i++) {
      const curve = new T.CatmullRomCurve3(
        Array.from({ length: 17 }, (_, j) => roofPoint(i / 21, (j / 16) ** 2)),
      );
      add(
        new T.TubeGeometry(curve, 19, i === -21 ? 0.024 : 0.012, 6, false),
        red,
        s,
      );
    }
  }
  return mergeGeometries(parts).translate(0, -2.16, 0);
}
type Controls = {
  progress: number;
  playing: boolean;
  update: (value: number) => void;
};
function Print({ progress, playing, update }: Controls) {
  const geometry = useMemo(() => model(false), []);
  const sachets = useMemo(() => model(true), []);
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
    group.current!.rotation.y = -0.76 + 0.5 * Math.sin(progress * Math.PI);
  });
  return (
    <group ref={group}>
      <mesh geometry={geometry} material={material} />
      <mesh geometry={sachets} visible={progress === 1}>
        <meshStandardMaterial vertexColors roughness={0.8} />
      </mesh>
    </group>
  );
}
export default function Pavilion(props: Controls & { failed: () => void }) {
  return (
    <Canvas
      dpr={[1, 1.6]}
      frameloop={props.playing ? "always" : "demand"}
      camera={{ position: [0, 2.5, 13.5], fov: 26 }}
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
