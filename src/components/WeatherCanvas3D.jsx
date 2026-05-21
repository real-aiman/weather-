import { useEffect, useRef } from 'react';
import { audioController } from '../utils/audioEngine';

const WeatherCanvas3D = ({ weatherState }) => {
  const mountRef = useRef(null);
  const activeStateRef = useRef(weatherState);

  useEffect(() => {
    activeStateRef.current = weatherState;
  }, [weatherState]);

  useEffect(() => {
    let active = true;

    const init = () => {
      if (!window.THREE || !mountRef.current) return;

      const W = mountRef.current.clientWidth;
      const H = mountRef.current.clientHeight;
      const THREE = window.THREE;

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x06060c, 0.015);

      const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 120);
      camera.position.z = 24;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(W, H);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      mountRef.current.innerHTML = '';
      mountRef.current.appendChild(renderer.domElement);

      scene.add(new THREE.AmbientLight(0xffffff, 0.4));

      const sun = new THREE.DirectionalLight(0x10b981, 1.5);
      sun.position.set(5, 12, 8);
      scene.add(sun);

      const focal = new THREE.PointLight(0x8b5cf6, 2.5, 50);
      scene.add(focal);

      const COUNT = 1500;
      const geo = new THREE.BufferGeometry();
      const pos = new Float32Array(COUNT * 3);
      const vel = new Float32Array(COUNT * 3);
      const seeds = new Float32Array(COUNT);

      for (let i = 0; i < COUNT; i++) {
        pos[i * 3]     = (Math.random() - 0.5) * 60;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 60;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 60;
        vel[i * 3]     = (Math.random() - 0.5) * 0.08;
        vel[i * 3 + 1] = -0.18 - Math.random() * 0.25;
        vel[i * 3 + 2] = (Math.random() - 0.5) * 0.08;
        seeds[i] = Math.random();
      }

      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));

      const mkTex = (color) => {
        const c = document.createElement('canvas');
        c.width = c.height = 16;
        const ctx = c.getContext('2d');
        const g = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
        g.addColorStop(0, color);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 16, 16);
        return new THREE.CanvasTexture(c);
      };

      const textures = {
        Clear:       mkTex('#eab308'),
        Rain:        mkTex('#06b6d4'),
        Snow:        mkTex('#ffffff'),
        Thunderstorm:mkTex('#a855f7'),
        Clouds:      mkTex('#64748b'),
      };

      const mat = new THREE.PointsMaterial({
        size: 0.5, transparent: true, opacity: 0.85,
        depthWrite: false, blending: THREE.AdditiveBlending,
      });

      const points = new THREE.Points(geo, mat);
      scene.add(points);

      let mx = 0, my = 0;
      const onMouse = (e) => {
        mx = (e.clientX - window.innerWidth  / 2) * 0.01;
        my = (e.clientY - window.innerHeight / 2) * 0.01;
      };
      window.addEventListener('mousemove', onMouse);

      const clock = new THREE.Clock();
      let stormAcc = 0;

      const loop = () => {
        if (!active) return;
        requestAnimationFrame(loop);

        const delta = clock.getDelta();
        const t = clock.getElapsedTime();
        const state = activeStateRef.current;
        const arr = geo.attributes.position.array;

        // Colors & sizes per condition
        if (state === 'Clear') {
          mat.color.setHex(0xeab308); mat.size = 0.52 + Math.sin(t * 2) * 0.06;
          mat.map = textures.Clear;
          focal.color.setHex(0xeab308); focal.intensity = 2.0 + Math.sin(t * 3) * 0.3;
          scene.fog.color.setHex(0x0a0614);
        } else if (state === 'Rain') {
          mat.color.setHex(0x06b6d4); mat.size = 0.35; mat.map = textures.Rain;
          focal.color.setHex(0x06b6d4); focal.intensity = 0.9;
          scene.fog.color.setHex(0x04080f);
        } else if (state === 'Snow') {
          mat.color.setHex(0xffffff); mat.size = 0.42; mat.map = textures.Snow;
          focal.color.setHex(0x10b981); focal.intensity = 0.8;
          scene.fog.color.setHex(0x05070d);
        } else if (state === 'Thunderstorm') {
          mat.color.setHex(0xa855f7); mat.size = 0.4; mat.map = textures.Thunderstorm;
          stormAcc += delta;
          if (stormAcc > 2.5 + Math.random() * 3.0) {
            audioController.triggerThunder();
            focal.intensity = 15.0; focal.color.setHex(0xffffff); stormAcc = 0;
          } else {
            focal.intensity = THREE.MathUtils.lerp(focal.intensity, 0.4, 0.06);
            focal.color.setHex(0xa855f7);
          }
          scene.fog.color.setHex(0x020206);
        } else {
          mat.color.setHex(0x64748b); mat.size = 0.75 + Math.sin(t) * 0.05; mat.map = textures.Clouds;
          focal.color.setHex(0x8b5cf6); focal.intensity = 1.0;
          scene.fog.color.setHex(0x05050b);
        }

        for (let i = 0; i < COUNT; i++) {
          const idx = i * 3;
          const s = seeds[i];
          if (state === 'Clear') {
            arr[idx]     += Math.sin(t + s * 40) * 0.012;
            arr[idx + 1] += Math.cos(t + s * 40) * 0.012;
          } else if (state === 'Rain' || state === 'Thunderstorm') {
            arr[idx + 1] += vel[idx + 1] * 2.0;
            arr[idx]     += vel[idx] * 0.1;
            if (arr[idx + 1] < -30) { arr[idx + 1] = 30; arr[idx] = (Math.random() - 0.5) * 60; }
          } else if (state === 'Snow') {
            arr[idx + 1] -= 0.05 + s * 0.04;
            arr[idx]     += Math.sin(t + s * 10) * 0.015;
            if (arr[idx + 1] < -30) { arr[idx + 1] = 30; arr[idx] = (Math.random() - 0.5) * 60; }
          } else {
            arr[idx]     += Math.sin(t * 0.1 + s * 3) * 0.006;
            arr[idx + 1] += Math.cos(t * 0.06 + s * 3) * 0.003;
          }
        }

        geo.attributes.position.needsUpdate = true;
        camera.position.x += (mx - camera.position.x) * 0.03;
        camera.position.y += (-my - camera.position.y) * 0.03;
        camera.lookAt(scene.position);
        renderer.render(scene, camera);
      };

      loop();

      const onResize = () => {
        if (!mountRef.current) return;
        const w = mountRef.current.clientWidth;
        const h = mountRef.current.clientHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', onResize);

      return () => {
        active = false;
        window.removeEventListener('resize', onResize);
        window.removeEventListener('mousemove', onMouse);
        if (mountRef.current) mountRef.current.innerHTML = '';
      };
    };

    if (!window.THREE) {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
      script.onload = init;
      document.head.appendChild(script);
    } else {
      init();
    }
  }, [weatherState]);

  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden rounded-3xl">
      <div ref={mountRef} className="w-full h-full" />
    </div>
  );
};

export default WeatherCanvas3D;