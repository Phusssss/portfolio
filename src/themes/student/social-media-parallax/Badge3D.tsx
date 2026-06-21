"use client";

import * as THREE from "three";
import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, extend, useFrame, useThree } from "@react-three/fiber";
import {
  useGLTF,
  useTexture,
  Environment,
  Lightformer,
  Text,
} from "@react-three/drei";
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
  RapierRigidBody,
} from "@react-three/rapier";
import { MeshLineGeometry, MeshLineMaterial } from "meshline";

extend({ MeshLineGeometry, MeshLineMaterial });

declare module "@react-three/fiber" {
  interface ThreeElements {
    meshLineGeometry: any;
    meshLineMaterial: any;
  }
}

useGLTF.preload("/assets/3d/card.glb");
useTexture.preload("/assets/images/tag_texture.png");
useTexture.preload("/assets/images/yersin-logo.png");

function roundedRectShape(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

const cardRadius = 0.07;
const CARD_W = 1.588;
const CARD_H = 1.0;
const CARD_CY = 0.55;

const segmentProps = {
  type: "dynamic",
  canSleep: true,
  colliders: false,
  angularDamping: 2,
  linearDamping: 2,
} as const;

interface Badge3DProps {
  name: string;
  title: string;
  email: string;
  avatarUrl?: string;
}

export function Badge3D({ name, title, email, avatarUrl }: Badge3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [cameraZoom, setCameraZoom] = useState(1);
  const [containerWidth, setContainerWidth] = useState(1200);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        setContainerWidth(w);
        // Reference: scene designed for ~1000px container width
        // Zoom adjusts to keep card proportionate on any screen size
        setCameraZoom(Math.max(0.28, Math.min(w / 1000, 0.85)));
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function stopProp(e: React.PointerEvent) {
    e.stopPropagation();
  }

  return (
    <div
      ref={containerRef}
      style={{ position: "absolute", inset: 0, zIndex: 50 }}
      onPointerDown={stopProp}
      onPointerMove={stopProp}
      onPointerUp={stopProp}
    >
      <Canvas
        camera={{ position: [0, 0, 13], fov: 24, zoom: cameraZoom }}
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", backgroundColor: "transparent", pointerEvents: "auto" }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={Math.PI} />
        <ResponsiveCamera containerWidth={containerWidth} />
        <Physics
          debug={false}
          interpolate
          gravity={[0, -40, 0]}
          timeStep={1 / 60}
        >
          <Suspense fallback={null}>
            <Band name={name} title={title} email={email} avatarUrl={avatarUrl} />
          </Suspense>
        </Physics>
        <Environment blur={0.75}>
          <Lightformer intensity={2} color="white" position={[0, -1, 5]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
          <Lightformer intensity={3} color="white" position={[-1, -1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
          <Lightformer intensity={3} color="white" position={[1, 1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
          <Lightformer intensity={10} color="white" position={[-10, 0, 14]} rotation={[0, Math.PI / 2, Math.PI / 3]} scale={[100, 10, 1]} />
        </Environment>
      </Canvas>
    </div>
  );
}

/** Adjusts the 3D camera to center the card on narrow viewports. */
function ResponsiveCamera({ containerWidth }: { containerWidth: number }) {
  const { camera } = useThree();

  useEffect(() => {
    // Shift camera left on mobile so the card (anchored at x=-1.5) appears centered
    const isNarrow = containerWidth < 768;
    const targetX = isNarrow ? -0.8 : 0;
    camera.position.x = targetX;
    camera.lookAt(targetX, 0, 0);
    camera.updateProjectionMatrix();
  }, [containerWidth, camera]);

  return null;
}

function Band(props: Badge3DProps) {
  const { name, title, email } = props;
  const band = useRef<THREE.Mesh<MeshLineGeometry, MeshLineMaterial>>(null);
  const fixed = useRef<RapierRigidBody>(null!);
  const j1 = useRef<RapierRigidBody>(null!);
  const j2 = useRef<RapierRigidBody>(null!);
  const j3 = useRef<RapierRigidBody>(null!);
  const card = useRef<RapierRigidBody>(null!);
  const vec = new THREE.Vector3();
  const ang = new THREE.Vector3();
  const rot = new THREE.Vector3();
  const dir = new THREE.Vector3();
  const [dragged, drag] = useState<THREE.Vector3 | false>(false);
  const [hovered, hover] = useState(false);

  const { nodes, materials } = useGLTF("/assets/3d/card.glb");
  const bandTex = useTexture("/assets/images/tag_texture.png");
  const logoTex = useTexture("/assets/images/yersin-logo.png");

  const avatarUrl = props.avatarUrl || "/assets/images/avatar.jpg";
  const avatarTex = useTexture(avatarUrl);

  const [curve] = useState(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(),
        new THREE.Vector3(),
        new THREE.Vector3(),
        new THREE.Vector3(),
      ])
  );

  useRopeJoint(fixed, j1, [[-1, 0, 0], [0, 0, 0], 2.5]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 2.5]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 2.5]);
  useSphericalJoint(j3, card, [[0, 0, 0], [0, 2.1, 0]]);

  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = dragged ? "grabbing" : "grab";
      return () => void (document.body.style.cursor = "auto");
    }
    return () => void (document.body.style.cursor = "auto");
  }, [hovered, dragged]);

  const tagRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!fixed.current || !j1.current || !j2.current || !j3.current || !band.current || !card.current) return;

    if (dragged) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach((ref) => ref.current?.wakeUp());
      card.current?.setNextKinematicTranslation({
        x: vec.x - dragged.x,
        y: vec.y - dragged.y,
        z: vec.z - dragged.z,
      });
    }

    if (fixed.current) {
      curve.points[0].copy(j3.current.translation());
      curve.points[1].copy(j2.current.translation());
      curve.points[2].copy(j1.current.translation());
      curve.points[3].copy(fixed.current.translation());
      band.current.geometry.setPoints(curve.getPoints(32));

      const mid = curve.getPoint(0.5);
      if (tagRef.current) {
        tagRef.current.position.set(mid.x, mid.y, mid.z + 0.15);
        const tangent = curve.getTangent(0.5);
        const angle = Math.atan2(tangent.y, tangent.x);
        tagRef.current.rotation.z = angle;
      }

      ang.copy(card.current.angvel());
      rot.copy(card.current.rotation());
      card.current.setAngvel({ x: ang.x, y: ang.y - rot.y * 0.25, z: ang.z }, false);
    }
  });

  curve.curveType = "chordal";
  bandTex.wrapS = bandTex.wrapT = THREE.RepeatWrapping;

  return (
    <>
      <group position={[-1.5, 8, 0]}>
        <RigidBody ref={fixed} {...segmentProps} type="fixed" />
        <RigidBody position={[0.5, 0, 0]} ref={j1} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1, 0, 0]} ref={j2} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1.5, 0, 0]} ref={j3} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>

        <RigidBody
          position={[2, 0, 0]}
          ref={card}
          {...segmentProps}
          type={dragged ? "kinematicPosition" : "dynamic"}
        >
          <CuboidCollider args={[CARD_W / 2, CARD_H / 2, 0.03]} />
          <group
            scale={2.8}
            position={[0, -1.25, -0.05]}
            onPointerOver={() => hover(true)}
            onPointerOut={() => hover(false)}
            onPointerUp={(e) => {
              (e.target as Element)?.releasePointerCapture(e.pointerId);
              drag(false);
            }}
            onPointerDown={(e) => {
              (e.target as Element)?.setPointerCapture(e.pointerId);
              if (card.current) {
                drag(new THREE.Vector3().copy(e.point).sub(vec.copy(card.current.translation())));
              }
            }}
          >
            {/* Card base - white */}
            {/* @ts-ignore */}
            <mesh geometry={nodes.card.geometry}>
              <meshStandardMaterial color="#ffffff" roughness={0.3} metalness={0.05} side={THREE.DoubleSide} />
            </mesh>

            {/* Red header band */}
            <mesh position={[0, 0.93, 0.01]}>
              <shapeGeometry args={[roundedRectShape(CARD_W, 0.18, 0.03)]} />
              <meshStandardMaterial color="#9B1E21" roughness={0.3} metalness={0.1} />
            </mesh>

            {/* Card edge for thickness */}
            <mesh position={[0, 0.55, -0.026]}>
              <extrudeGeometry args={[roundedRectShape(CARD_W, 1.0, cardRadius), { depth: 0.05, bevelEnabled: false }]} />
              <meshStandardMaterial color="#9B1E21" roughness={0.5} metalness={0.05} />
            </mesh>
            <mesh position={[0, 0.55, -0.0275]}>
              <extrudeGeometry args={[roundedRectShape(CARD_W, 1.0, cardRadius), { depth: 0.005, bevelEnabled: false }]} />
              <meshStandardMaterial color="#f5f5f5" roughness={0.5} metalness={0.05} />
            </mesh>

            {/* Metal clip */}
            {/* @ts-ignore */}
            <mesh geometry={nodes.clip.geometry} material={materials.metal} material-roughness={0.3} />
            {/* Metal clamp */}
            {/* @ts-ignore */}
            <mesh geometry={nodes.clamp.geometry} material={materials.metal} />

            {/* University logo */}
            <mesh position={[-0.632, 0.90, 0.03]}>
              <planeGeometry args={[0.135, 0.135]} />
              <meshBasicMaterial map={logoTex} transparent />
            </mesh>

            {/* School name - English */}
            <Text
              position={[-0.524, 0.947, 0.03]}
              fontSize={0.022}
              color="#ffffff"
              anchorX="left"
              anchorY="middle"
              font="https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuFuYMZg.ttf"
              fontWeight={700}
              letterSpacing={0.5}
            >
              YOUR UNIVERSITY NAME
            </Text>

            {/* School name - Vietnamese */}
            <Text
              position={[-0.524, 0.893, 0.03]}
              fontSize={0.026}
              color="#ffffff"
              anchorX="left"
              anchorY="middle"
              font="https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuFuYMZg.ttf"
              fontWeight={800}
              letterSpacing={0.3}
            >
              TRƯỜNG XXX-XXX
            </Text>

            {/* Card title */}
            <Text
              position={[0, 0.73, 0.03]}
              fontSize={0.055}
              color="#ffffff"
              anchorX="center"
              anchorY="top"
              font="https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuFuYMZg.ttf"
              fontWeight={900}
              letterSpacing={1}
            >
              THẺ SINH VIÊN
            </Text>

            {/* Photo frame */}
            <mesh position={[-0.524, 0.407, 0.035]}>
              <planeGeometry args={[0.353, 0.441]} />
              <meshBasicMaterial color="#d8d8d8" />
            </mesh>

            {/* Photo */}
            <mesh position={[-0.524, 0.407, 0.04]}>
              <planeGeometry args={[0.333, 0.42]} />
              <meshBasicMaterial map={avatarTex} color="#f5f5f5" side={THREE.DoubleSide} />
            </mesh>

            {/* Full name */}
            <Text
              position={[-0.282, 0.595, 0.03]}
              fontSize={0.038}
              color="#ffffff"
              anchorX="left"
              anchorY="top"
              font="https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuFuYMZg.ttf"
              fontWeight={800}
              letterSpacing={0.5}
            >
              {name.toUpperCase()}
            </Text>

            {/* MSSV */}
            <Text
              position={[-0.282, 0.511, 0.03]}
              fontSize={0.024}
              color="#ffffff"
              anchorX="left"
              anchorY="top"
              font="https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuFuYMZg.ttf"
              fontWeight={700}
            >
              {title}
            </Text>

            {/* Email */}
            <Text
              position={[-0.282, 0.427, 0.03]}
              fontSize={0.024}
              color="#ffffff"
              anchorX="left"
              anchorY="top"
              font="https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuFuYMZg.ttf"
            >
              {email}
            </Text>

            {/* Bottom barcode */}
            <mesh position={[-0.05, 0.26, 0.03]}>
              <planeGeometry args={[0.45, 0.08]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
            {Array.from({ length: 45 }).map((_, i) => (
              <mesh key={i} position={[-0.25 + i * 0.01, 0.26, 0.031]}>
                <planeGeometry args={[Math.random() > 0.5 ? 0.006 : 0.003, 0.06]} />
                <meshBasicMaterial color="#000000" />
              </mesh>
            ))}
          </group>
        </RigidBody>
      </group>

      {/* Band — MeshLine */}
      <group>
        <mesh ref={band}>
          <meshLineGeometry />
          <meshLineMaterial
            color="#c41e3a"
            depthTest={false}
            resolution={new THREE.Vector2(2, 1)}
            lineWidth={1}
          />
        </mesh>
      </group>

      {/* Tag on rope */}
      <group ref={tagRef}>
        <Text
          position={[-1, 0, 0.01]}
          fontSize={0.08}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          font="https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuFuYMZg.ttf"
          fontWeight={700}
          letterSpacing={0.08}
        >
          TRƯỜNG XXX-XXX
        </Text>
      </group>
    </>
  );
}
