"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export function Melora3DCompanion() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = host.current;
    if (!root) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0.15, 8.7);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.setAttribute("aria-hidden", "true");
    root.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xf8fff0, 0x777b60, 2.1));
    const key = new THREE.DirectionalLight(0xffffff, 3.2);
    key.position.set(-4, 6, 7); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); scene.add(key);
    const rim = new THREE.PointLight(0xc8ff00, 20, 12); rim.position.set(3, 1, -2); scene.add(rim);
    const goldLight = new THREE.PointLight(0xd4af37, 9, 10); goldLight.position.set(-4, -1, 3); scene.add(goldLight);

    const robot = new THREE.Group(); scene.add(robot);
    const pearl = new THREE.MeshStandardMaterial({ color: 0xf5f4eb, metalness: 0.24, roughness: 0.24 });
    const pearlShade = new THREE.MeshStandardMaterial({ color: 0xd6dbcf, metalness: 0.35, roughness: 0.3 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.82, roughness: 0.2 });
    const dark = new THREE.MeshPhysicalMaterial({ color: 0x07100c, metalness: 0.45, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.08 });
    const lime = new THREE.MeshStandardMaterial({ color: 0xc8ff00, emissive: 0x8db900, emissiveIntensity: 2.1, metalness: 0.12, roughness: 0.22 });
    const eyeMat = new THREE.MeshStandardMaterial({ color: 0xc8ff00, emissive: 0xc8ff00, emissiveIntensity: 3.8, roughness: 0.18 });
    const add = (geometry: THREE.BufferGeometry, material: THREE.Material, parent: THREE.Object3D, pos: [number,number,number], scale?: [number,number,number]) => {
      const mesh = new THREE.Mesh(geometry, material); mesh.position.set(...pos); if (scale) mesh.scale.set(...scale);
      mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh); return mesh;
    };
    const rounded = (w:number,h:number,d:number,r:number) => new RoundedBoxGeometry(w,h,d,5,r);

    // Feet and lower body: distinct sculpted forms with soft studio reflections.
    const torso = new THREE.Group(); torso.position.y = -0.92; robot.add(torso);
    add(new THREE.SphereGeometry(0.72,48,32), pearl, torso, [0,-0.08,0], [0.94,1.12,0.72]);
    add(rounded(0.95,0.2,0.72,0.09), pearlShade, torso, [0,-0.76,0]);
    for (const x of [-0.38,0.38]) {
      const leg = new THREE.Group(); leg.position.set(x,-1.28,0); robot.add(leg);
      add(new THREE.CapsuleGeometry(0.18,0.45,8,16), pearl, leg, [0,-0.25,0]);
      add(rounded(0.46,0.2,0.56,0.09), gold, leg, [0,-0.59,0.08]);
      add(rounded(0.18,0.06,0.04,0.025), lime, leg, [0,-0.1,0.19]);
    }
    // Arms with gold joint caps.
    for (const side of [-1,1]) {
      const arm = new THREE.Group(); arm.position.set(side*0.79,-0.73,0); arm.rotation.z = side*-0.18; robot.add(arm);
      add(new THREE.CapsuleGeometry(0.17,0.48,8,16), pearlShade, arm, [side*0.12,-0.2,0]);
      add(new THREE.SphereGeometry(0.2,32,24), pearl, arm, [side*0.18,-0.51,0.02]);
      add(new THREE.SphereGeometry(0.105,24,16), gold, arm, [side*0.18,-0.51,0.19]);
    }
    // Oversized head shell and deep glass face.
    const head = new THREE.Group(); head.position.set(0,0.42,0.04); robot.add(head);
    add(new THREE.SphereGeometry(1.28,64,48), pearl, head, [0,0,0], [1.02,1.02,0.78]);
    add(new THREE.SphereGeometry(1.12,64,48), pearlShade, head, [0,0,0.04], [1.01,1.01,0.8]);
    add(new THREE.SphereGeometry(1.06,64,48), dark, head, [0,0.015,0.19], [0.99,0.99,0.78]);
    // Face highlights, expressive lime eyes, and a warm smile.
    const eyeCurve = (side:number) => {
      const pts = [new THREE.Vector3(side*0.22,0.16,0.91),new THREE.Vector3(side*0.34,0.28,0.93),new THREE.Vector3(side*0.5,0.29,0.88),new THREE.Vector3(side*0.61,0.18,0.8)];
      const curve = new THREE.CatmullRomCurve3(pts);
      return new THREE.Mesh(new THREE.TubeGeometry(curve,32,0.055,12,false),eyeMat);
    };
    head.add(eyeCurve(-1),eyeCurve(1));
    const smileCurve = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.25,-0.32,0.93),new THREE.Vector3(0,-0.44,0.98),new THREE.Vector3(0.25,-0.32,0.93)]);
    add(new THREE.TubeGeometry(smileCurve,32,0.026,10,false), gold, head, [0,0,0]);
    // Side ear pods and gold detailing.
    for (const side of [-1,1]) {
      add(new THREE.SphereGeometry(0.29,32,24), pearlShade, head, [side*1.17,-0.02,0.04], [0.58,0.82,0.55]);
      add(new THREE.SphereGeometry(0.18,32,24), gold, head, [side*1.25,-0.02,0.2], [0.56,0.78,0.45]);
      add(new THREE.SphereGeometry(0.09,24,16), lime, head, [side*1.29,-0.02,0.29], [0.55,0.8,0.42]);
    }
    // A tiny antenna makes the silhouette recognisable at phone size.
    add(new THREE.CylinderGeometry(0.045,0.055,0.3,24), gold, head, [0,1.24,0]);
    add(new THREE.SphereGeometry(0.13,32,24), lime, head, [0,1.43,0]);
    add(new THREE.SphereGeometry(0.055,24,16), gold, head, [-0.045,1.48,0.08]);

    // Floating accent orbs add depth without clutter.
    const orbA = add(new THREE.IcosahedronGeometry(0.12,2), gold, robot, [-1.75,1.05,-0.2]);
    const orbB = add(new THREE.IcosahedronGeometry(0.085,2), lime, robot, [1.72,-0.55,0.1]);
    const ground = new THREE.Mesh(new THREE.CircleGeometry(2.25,64), new THREE.MeshBasicMaterial({ color: 0xc8ff00, transparent:true, opacity:0.12 }));
    ground.rotation.x = -Math.PI/2; ground.position.set(0,-2.05,-0.3); scene.add(ground);

    const resize = () => {
      const width = Math.max(root.clientWidth, 1), height = Math.max(root.clientHeight, 1);
      camera.aspect = width/height; camera.position.z = width < 420 ? 9.6 : 8.7; camera.updateProjectionMatrix();
      renderer.setSize(width,height,false);
    };
    const observer = new ResizeObserver(resize); observer.observe(root); resize();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0; let pointerX = 0; let pointerY = 0; let targetX = 0; let targetY = 0;
    const onPointer = (event:PointerEvent) => { const rect=root.getBoundingClientRect(); targetY=((event.clientX-rect.left)/rect.width-.5)*0.22; targetX=((event.clientY-rect.top)/rect.height-.5)*-0.14; };
    root.addEventListener("pointermove",onPointer);
    const clock = new THREE.Clock();
    const animate = () => {
      frame = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      if (!reduceMotion) {
        robot.position.y = Math.sin(t*1.05)*0.07;
        robot.rotation.y += (targetY-robot.rotation.y)*0.035;
        robot.rotation.x += (targetX-robot.rotation.x)*0.035;
        head.rotation.z = Math.sin(t*0.7)*0.018;
        orbA.position.y = 1.05+Math.sin(t*1.4)*0.12;
        orbB.position.y = -0.55+Math.cos(t*1.6)*0.1;
      }
      renderer.render(scene,camera);
    };
    animate();
    return () => {
      cancelAnimationFrame(frame); observer.disconnect(); root.removeEventListener("pointermove",onPointer);
      scene.traverse(obj => { if (obj instanceof THREE.Mesh) { obj.geometry.dispose(); const materials=Array.isArray(obj.material)?obj.material:[obj.material]; materials.forEach(m=>m.dispose()); } });
      renderer.dispose(); renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} className="melora-3d-stage" role="img" aria-label="Interactive three-dimensional pearl-white MELORA companion robot with a glossy face and neon-lime eyes"><div className="melora-3d-fallback" aria-hidden="true"><span>✦</span><strong>MELORA</strong><small>Your AI companion</small></div></div>;
}
