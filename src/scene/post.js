// ---------------------------------------------------------------------------
// Lightweight post-processing: HDR scene target (MSAA when available),
// dual-filter bloom (soft threshold, 3 mip levels), colour grade, vignette,
// tone mapping and sRGB output in one composite pass.
// Cost: ~8 tiny fullscreen passes. Disabled on "Low" graphics.
// ---------------------------------------------------------------------------
import * as THREE from 'three';

const VS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

function pass(frag, uniforms) {
  return new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false, toneMapped: false });
}

export class Post {
  constructor(renderer, { samples = 4 } = {}) {
    this.r = renderer;
    this.enabled = true;
    this.bloom = 0.42;
    this.threshold = 0.98;
    this.vignette = 0.32;
    this.saturation = 1.12;
    this.contrast = 1.07;
    this.tint = new THREE.Color(1, 1, 1);
    this.flash = 0; // white flash (finish moments)
    const opts = { type: THREE.HalfFloatType, depthBuffer: false, stencilBuffer: false };
    this.scene = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples });
    this.mips = [0, 1, 2, 3].map(() => new THREE.WebGLRenderTarget(4, 4, opts));
    this.ups = [0, 1, 2].map(() => new THREE.WebGLRenderTarget(4, 4, opts));
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
    this.quad.frustumCulled = false;
    this.fsScene = new THREE.Scene();
    this.fsScene.add(this.quad);
    this.fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    this.mBright = pass(
      `uniform sampler2D tMap; uniform vec2 uTexel; uniform float uThr; varying vec2 vUv;
       vec3 s(vec2 o){ return texture2D(tMap, vUv + o * uTexel).rgb; }
       void main(){
         vec3 c = (s(vec2(-1.0,-1.0)) + s(vec2(1.0,-1.0)) + s(vec2(-1.0,1.0)) + s(vec2(1.0,1.0))) * 0.25;
         float br = max(c.r, max(c.g, c.b));
         float soft = clamp(br - uThr + 0.12, 0.0, 0.24);
         soft = soft * soft * (1.0 / 0.48);
         float k = max(soft, br - uThr) / max(br, 1e-4);
         gl_FragColor = vec4(c * k, 1.0);
       }`,
      { tMap: { value: null }, uTexel: { value: new THREE.Vector2() }, uThr: { value: 0.8 } }
    );
    this.mDown = pass(
      `uniform sampler2D tMap; uniform vec2 uTexel; varying vec2 vUv;
       void main(){
         vec3 c = texture2D(tMap, vUv).rgb * 4.0;
         c += texture2D(tMap, vUv + vec2(-1.0,-1.0) * uTexel).rgb;
         c += texture2D(tMap, vUv + vec2( 1.0,-1.0) * uTexel).rgb;
         c += texture2D(tMap, vUv + vec2(-1.0, 1.0) * uTexel).rgb;
         c += texture2D(tMap, vUv + vec2( 1.0, 1.0) * uTexel).rgb;
         gl_FragColor = vec4(c / 8.0, 1.0);
       }`,
      { tMap: { value: null }, uTexel: { value: new THREE.Vector2() } }
    );
    this.mUp = pass(
      `uniform sampler2D tMap; uniform sampler2D tAdd; uniform vec2 uTexel; varying vec2 vUv;
       void main(){
         vec3 c = vec3(0.0);
         c += texture2D(tMap, vUv + vec2(-2.0, 0.0) * uTexel).rgb;
         c += texture2D(tMap, vUv + vec2( 2.0, 0.0) * uTexel).rgb;
         c += texture2D(tMap, vUv + vec2( 0.0,-2.0) * uTexel).rgb;
         c += texture2D(tMap, vUv + vec2( 0.0, 2.0) * uTexel).rgb;
         c += texture2D(tMap, vUv + vec2(-1.0,-1.0) * uTexel).rgb * 2.0;
         c += texture2D(tMap, vUv + vec2( 1.0,-1.0) * uTexel).rgb * 2.0;
         c += texture2D(tMap, vUv + vec2(-1.0, 1.0) * uTexel).rgb * 2.0;
         c += texture2D(tMap, vUv + vec2( 1.0, 1.0) * uTexel).rgb * 2.0;
         gl_FragColor = vec4(c / 12.0 + texture2D(tAdd, vUv).rgb, 1.0);
       }`,
      { tMap: { value: null }, tAdd: { value: null }, uTexel: { value: new THREE.Vector2() } }
    );
    this.mComp = new THREE.ShaderMaterial({
      vertexShader: VS,
      uniforms: {
        tScene: { value: null },
        tBloom: { value: null },
        uBloom: { value: 0.5 },
        uVig: { value: 0.3 },
        uSat: { value: 1.08 },
        uCon: { value: 1.04 },
        uTint: { value: new THREE.Color(1, 1, 1) },
        uFlash: { value: 0 },
        uAspect: { value: 1 },
      },
      fragmentShader: `
        uniform sampler2D tScene; uniform sampler2D tBloom; uniform float uBloom, uVig, uSat, uCon, uFlash, uAspect; uniform vec3 uTint;
        varying vec2 vUv;
        void main(){
          vec3 c = texture2D(tScene, vUv).rgb;
          c += texture2D(tBloom, vUv).rgb * uBloom;
          vec2 q0 = (vUv - 0.5) * vec2(uAspect, 1.0);
          float edge = smoothstep(0.15, 0.95, length(q0) * 1.15);
          c *= mix(vec3(1.0), uTint, 0.3 + 0.7 * edge);
          float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
          c = max(mix(vec3(l), c, uSat), 0.0);
          c = max(mix(vec3(0.18), c, uCon), 0.0);
          vec2 q = (vUv - 0.5) * vec2(uAspect, 1.0);
          float v = smoothstep(0.35, 1.05, length(q) * 1.1);
          c *= 1.0 - v * uVig;
          c = mix(c, vec3(1.0), uFlash);
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
      depthTest: false,
      depthWrite: false,
    });
    this.w = 4;
    this.h = 4;
  }

  setSize(w, h, dpr) {
    const W = Math.max(4, Math.round(w * dpr));
    const H = Math.max(4, Math.round(h * dpr));
    this.w = W;
    this.h = H;
    this.scene.setSize(W, H);
    let mw = W;
    let mh = H;
    for (let i = 0; i < 4; i++) {
      mw = Math.max(2, Math.round(mw / 2));
      mh = Math.max(2, Math.round(mh / 2));
      this.mips[i].setSize(mw, mh);
      if (i < 3) this.ups[i].setSize(mw, mh);
    }
    this.mComp.uniforms.uAspect.value = W / H;
  }

  blit(mat, target) {
    this.quad.material = mat;
    this.r.setRenderTarget(target);
    this.r.render(this.fsScene, this.fsCam);
  }

  render(scene, camera) {
    const r = this.r;
    if (!this.enabled) {
      r.setRenderTarget(null);
      r.render(scene, camera);
      return;
    }
    r.setRenderTarget(this.scene);
    r.render(scene, camera);
    // bloom: bright pass at 1/2, down to 1/16, back up to 1/2
    const m = this.mips;
    this.mBright.uniforms.tMap.value = this.scene.texture;
    this.mBright.uniforms.uTexel.value.set(1 / this.w, 1 / this.h);
    this.mBright.uniforms.uThr.value = this.threshold;
    this.blit(this.mBright, m[0]);
    for (let i = 1; i < 4; i++) {
      this.mDown.uniforms.tMap.value = m[i - 1].texture;
      this.mDown.uniforms.uTexel.value.set(1 / m[i - 1].width, 1 / m[i - 1].height);
      this.blit(this.mDown, m[i]);
    }
    let src = m[3];
    for (let i = 2; i >= 0; i--) {
      this.mUp.uniforms.tMap.value = src.texture;
      this.mUp.uniforms.tAdd.value = m[i].texture;
      this.mUp.uniforms.uTexel.value.set(0.5 / src.width, 0.5 / src.height);
      this.blit(this.mUp, this.ups[i]);
      src = this.ups[i];
    }
    const u = this.mComp.uniforms;
    u.tScene.value = this.scene.texture;
    u.tBloom.value = src.texture;
    u.uBloom.value = this.bloom / 4;
    u.uVig.value = this.vignette;
    u.uSat.value = this.saturation;
    u.uCon.value = this.contrast;
    u.uTint.value.copy(this.tint);
    u.uFlash.value = this.flash;
    this.blit(this.mComp, null);
  }

  dispose() {
    this.scene.dispose();
    this.mips.forEach((t) => t.dispose());
    this.ups.forEach((t) => t.dispose());
  }
}
