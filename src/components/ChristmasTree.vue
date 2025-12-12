<template>
  <div ref="container" class="scene-container">
    <div v-if="loading" class="loading">正在生成节日粒子...</div>
    
    <!-- UI 层 -->
    <div class="ui-layer">
      <div class="controls">
        <button class="btn" @click="toggleFullscreen">
          {{ isFullscreen ? '退出全屏' : '全屏沉浸' }}
        </button>
        <label class="btn upload-btn">
          上传照片
          <input type="file" multiple accept="image/*" @change="handleFileUpload" hidden>
        </label>
      </div>
      
      <!-- 照片覆盖层 (DOM元素，用于最高清晰度展示) -->
      <transition name="fade">
        <div v-if="activePhoto" class="active-photo-container" @click="closePhoto">
          <div class="photo-glow"></div>
          <img :src="activePhoto.url" class="photo-img" :style="activePhotoStyle" />
        </div>
      </transition>
    </div>
  </div>
</template>

<script>
import * as THREE from 'three';
import gsap from 'gsap';

export default {
  name: 'ChristmasTree',
  props: {
    handState: { type: String, default: 'tree' }, // 'tree', 'scatter', 'pinch'
    handPosition: { type: Object, default: () => ({ x: 0.5, y: 0.5 }) },
    isPinching: { type: Boolean, default: false },
    pinchPosition: { type: Object, default: () => ({ x: 0, y: 0 }) }
  },
  data() {
    return {
      loading: true,
      isFullscreen: false,
      activePhoto: null,
      activePhotoStyle: {},
      photos: [], // { id, url, texture, mesh }
      
      // 场景对象
      scene: null,
      camera: null,
      renderer: null,
      mouse: new THREE.Vector2(),
      raycaster: new THREE.Raycaster(),
      
      // 粒子组
      instances: [], // 存储不同的 InstancedMesh
      dummy: new THREE.Object3D(),
      
      // 动画状态
      time: 0,
      dispersion: 0, // 0 = 聚合(树), 1 = 散开
      rotationSpeed: 0,
      interactionPaused: false, // 当查看照片时暂停粒子动画
    };
  },
  watch: {
    handState(newVal) {
      if (this.interactionPaused) return;

      if (newVal === 'scatter') {
        gsap.to(this, { dispersion: 1, duration: 1.5, ease: 'power2.out' });
      } else if (newVal === 'tree') {
        gsap.to(this, { dispersion: 0, duration: 1.5, ease: 'back.out(1.2)' });
      }
    },
    isPinching(newVal) {
      if (newVal && !this.activePhoto) {
        this.checkInteraction();
      } else if (!newVal && this.activePhoto) {
        // 保持照片显示，直到用户松手后再过一会，或者再次捏合取消？
        // 根据需求： "放开时照片再隐藏"
        this.closePhoto();
      }
    }
  },
  mounted() {
    this.initThree();
    this.generateAssets().then(() => {
      this.createParticles();
      this.createPhotoPlaceholders();
      this.loading = false;
      this.animate();
    });
    window.addEventListener('resize', this.onResize);
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.onResize);
    // Cleanup Three.js
  },
  methods: {
    initThree() {
      const container = this.$refs.container;
      this.scene = new THREE.Scene();
      // 深色夜空背景
      this.scene.background = new THREE.Color(0x050510);
      this.scene.fog = new THREE.FogExp2(0x050510, 0.02);

      this.camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
      this.camera.position.set(0, 10, 35);
      this.camera.lookAt(0, 10, 0);

      this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
      this.renderer.setSize(window.innerWidth, window.innerHeight);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      // 开启物理光照计算
      this.renderer.physicallyCorrectLights = true;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      container.appendChild(this.renderer.domElement);

      // 灯光
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
      this.scene.add(ambientLight);

      // 顶部灯泡光 (树顶约 y=20)
      const topLight = new THREE.PointLight(0xffdd00, 2, 50);
      topLight.position.set(0, 22, 0);
      this.scene.add(topLight);
      
      // 侧面补光，增强反光质感
      const dirLight = new THREE.DirectionalLight(0xffffff, 1);
      dirLight.position.set(10, 10, 20);
      this.scene.add(dirLight);
    },

    async generateAssets() {
      // 生成 Emoji 纹理贴图
      this.textures = {
        gift: this.createEmojiTexture('🎁'),
        santa: this.createEmojiTexture('🎅'),
        bell: this.createEmojiTexture('🔔'),
        sock: this.createEmojiTexture('🧦'),
        tree: this.createEmojiTexture('🎄'),
        tie: this.createEmojiTexture('👔'),
      };
      // 基础几何体
      this.geometries = {
        box: new THREE.BoxGeometry(0.8, 0.8, 0.8),
        sphere: new THREE.SphereGeometry(0.5, 16, 16),
        tetra: new THREE.TetrahedronGeometry(0.6),
        plane: new THREE.PlaneGeometry(1, 1) // 用于 Emoji
      };
      // 材质 (反光效果)
      this.baseMaterial = new THREE.MeshStandardMaterial({
        roughness: 0.2,
        metalness: 0.6,
        color: 0xffffff
      });
    },

    createEmojiTexture(emoji) {
      const canvas = document.createElement('canvas');
      canvas.width = 128;
      canvas.height = 128;
      const ctx = canvas.getContext('2d');
      ctx.font = '100px serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'white';
      ctx.fillText(emoji, 64, 64);
      const tex = new THREE.CanvasTexture(canvas);
      tex.needsUpdate = true;
      return tex;
    },

    createParticles() {
      // 定义不同类型的粒子组
      const types = [
        { geo: this.geometries.sphere, color: 0xff0000, count: 400 }, // 红球
        { geo: this.geometries.sphere, color: 0xd4af37, count: 400 }, // 金球
        { geo: this.geometries.box, color: 0x00ff00, count: 300 },    // 绿盒
        { geo: this.geometries.tetra, color: 0xffffff, count: 300 },  // 白三角
        // Emoji 粒子 (使用 Plane + Texture)
        { geo: this.geometries.box, map: this.textures.gift, count: 100 },
        { geo: this.geometries.box, map: this.textures.santa, count: 50 },
        { geo: this.geometries.box, map: this.textures.bell, count: 100 },
        { geo: this.geometries.box, map: this.textures.sock, count: 50 },
      ];

      types.forEach(type => {
        const mat = this.baseMaterial.clone();
        if (type.map) {
          mat.map = type.map;
          mat.transparent = true;
        } else {
          mat.color.setHex(type.color);
        }

        const mesh = new THREE.InstancedMesh(type.geo, mat, type.count);
        
        // 初始化自定义数据数组用于存储目标位置
        const treePos = new Float32Array(type.count * 3);
        const scatterPos = new Float32Array(type.count * 3);
        const randomOffsets = new Float32Array(type.count * 3); // 旋转时的偏移

        for (let i = 0; i < type.count; i++) {
          // 树形分布 (圆锥螺旋)
          const angle = Math.random() * Math.PI * 2 * 6; // 6圈
          const h = Math.random() * 20; // 高度 0-20
          const r = (20 - h) * 0.4 * Math.random() + 0.5; // 底部宽，顶部窄
          
          const x = Math.cos(angle) * r;
          const y = h;
          const z = Math.sin(angle) * r;

          treePos[i*3] = x;
          treePos[i*3+1] = y;
          treePos[i*3+2] = z;

          // 散开分布 (围绕中心的球体云)
          const sr = 15 + Math.random() * 10;
          const sTheta = Math.random() * Math.PI * 2;
          const sPhi = Math.acos(2 * Math.random() - 1);
          
          scatterPos[i*3] = sr * Math.sin(sPhi) * Math.cos(sTheta);
          scatterPos[i*3+1] = sr * Math.sin(sPhi) * Math.sin(sTheta) + 10;
          scatterPos[i*3+2] = sr * Math.cos(sPhi);

          // 随机旋转相位
          randomOffsets[i*3] = Math.random() * Math.PI;
          
          // 初始设置
          this.dummy.position.set(x, y, z);
          this.dummy.updateMatrix();
          mesh.setMatrixAt(i, this.dummy.matrix);
        }

        mesh.userData = { treePos, scatterPos, randomOffsets, count: type.count };
        this.scene.add(mesh);
        this.instances.push(mesh);
      });
    },

    createPhotoPlaceholders() {
      // 默认填充 100 张图片
      // 使用 loremflickr 获取人像/模特类图片来模拟"美女图片"的需求
      // 使用 lock 参数确保每张图片不同但刷新后保持一致
      for (let i = 0; i < 100; i++) {
        // 尺寸设置为 300x400 以优化加载性能
        const url = `https://loremflickr.com/300/400/girl,model,fashion?lock=${i}`;
        // 稍微延时加载，避免瞬间卡顿
        setTimeout(() => {
            this.addPhoto(url);
        }, i * 30);
      }
    },

    addPhoto(url) {
      const texture = new THREE.TextureLoader().load(url);
      const mat = new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide });
      const geo = new THREE.PlaneGeometry(1.5, 1.5);
      const mesh = new THREE.Mesh(geo, mat);
      
      // 随机位置 (在树的表面)
      const angle = Math.random() * Math.PI * 2;
      const h = Math.random() * 18 + 1;
      const r = (20 - h) * 0.45;
      mesh.position.set(Math.cos(angle) * r, h, Math.sin(angle) * r);
      
      // 存储原始位置用于恢复
      mesh.userData = {
        originalPos: mesh.position.clone(),
        scatterPos: new THREE.Vector3(
          (Math.random() - 0.5) * 30,
          (Math.random() - 0.5) * 30 + 10,
          (Math.random() - 0.5) * 30
        ),
        id: Math.random().toString(36).substr(2, 9),
        url: url
      };

      this.scene.add(mesh);
      this.photos.push(mesh);
    },

    animate() {
      requestAnimationFrame(this.animate);
      if (!this.scene) return;

      this.time += 0.01;

      // 根据手势位置控制旋转速度 (x: 0-1)
      // 如果暂停交互(正在看照片)，停止旋转
      if (!this.activePhoto) {
          const targetRotSpeed = (this.handPosition.x - 0.5) * 4;
          this.rotationSpeed += (targetRotSpeed - this.rotationSpeed) * 0.1;
          this.scene.rotation.y += this.rotationSpeed * 0.02;
      }

      // 更新所有 InstancedMesh 粒子
      this.instances.forEach(mesh => {
        const { treePos, scatterPos, count, randomOffsets } = mesh.userData;
        
        for (let i = 0; i < count; i++) {
          const ix = i * 3;
          
          // Lerp 位置
          const tx = treePos[ix];
          const ty = treePos[ix+1];
          const tz = treePos[ix+2];
          
          const sx = scatterPos[ix];
          const sy = scatterPos[ix+1];
          const sz = scatterPos[ix+2];

          // 核心插值逻辑
          let x = tx + (sx - tx) * this.dispersion;
          let y = ty + (sy - ty) * this.dispersion;
          let z = tz + (sz - tz) * this.dispersion;

          // 散开时的漂浮动效
          if (this.dispersion > 0.1) {
             const offset = randomOffsets[ix];
             y += Math.sin(this.time + offset) * 0.5 * this.dispersion;
             x += Math.cos(this.time * 0.5 + offset) * 0.2 * this.dispersion;
          }

          this.dummy.position.set(x, y, z);
          
          // 自身旋转
          this.dummy.rotation.x = this.time + ix;
          this.dummy.rotation.y = this.time * 0.5 + ix;
          
          this.dummy.updateMatrix();
          mesh.setMatrixAt(i, this.dummy.matrix);
        }
        mesh.instanceMatrix.needsUpdate = true;
      });

      // 更新照片粒子
      this.photos.forEach(mesh => {
        if (mesh === this.activePhoto?.mesh) return; // 正在查看的照片不由循环控制位置

        const u = mesh.userData;
        mesh.position.lerpVectors(u.originalPos, u.scatterPos, this.dispersion);
        mesh.lookAt(this.camera.position); // 始终朝向相机
        
        // 呼吸效果
        const scale = 1 + Math.sin(this.time * 2 + mesh.id) * 0.1;
        mesh.scale.set(scale, scale, scale);
      });

      this.renderer.render(this.scene, this.camera);
    },

    checkInteraction() {
      // 将捏合坐标 (0-1) 转换为 Normalized Device Coordinates (-1 to +1)
      // 注意: pinchPosition y 是 0(top) to 1(bottom)
      this.mouse.x = (this.pinchPosition.x * 2) - 1;
      this.mouse.y = -(this.pinchPosition.y * 2) + 1;

      this.raycaster.setFromCamera(this.mouse, this.camera);
      
      const intersects = this.raycaster.intersectObjects(this.photos);
      
      if (intersects.length > 0) {
        const selectedMesh = intersects[0].object;
        this.openPhoto(selectedMesh);
      }
    },

    openPhoto(mesh) {
      if (this.activePhoto) return;
      this.interactionPaused = true;
      
      const data = mesh.userData;
      this.activePhoto = {
        mesh: mesh,
        url: data.url
      };

      // GSAP 动画：从当前 3D 位置飞向屏幕中心
      // 为了实现"丝滑过度"，我们先计算 Mesh 在屏幕上的 2D 位置
      const vector = mesh.position.clone();
      vector.project(this.camera);
      
      const startX = (vector.x * 0.5 + 0.5) * window.innerWidth;
      const startY = (-(vector.y * 0.5) + 0.5) * window.innerHeight;

      // 设置初始样式 (对应 Mesh 的位置)
      this.activePhotoStyle = {
        top: `${startY}px`,
        left: `${startX}px`,
        width: '0px',
        height: '0px',
        opacity: 0,
        transform: 'translate(-50%, -50%) rotate(0deg)'
      };

      // 强制 Vue 更新后再执行动画
      this.$nextTick(() => {
        // 随机选择一种出场动效
        const effects = [
            { scale: 1, rotation: 360, ease: "elastic.out(1, 0.3)" },
            { scale: 1, rotation: -15, ease: "power4.out" },
            { scale: 1, rotation: 0, ease: "back.out(1.7)" }
        ];
        const effect = effects[Math.floor(Math.random() * effects.length)];

        // 更新为全屏居中样式
        this.activePhotoStyle = {
            top: '50%',
            left: '50%',
            width: '60vmin', // 视口宽度的 60%
            height: '60vmin',
            opacity: 1,
            transform: `translate(-50%, -50%) rotate(${effect.rotation}deg)`,
            transition: `all 0.8s ${effect.ease}` // 使用 CSS transition 配合 Vue 绑定简化，或者用 GSAP 设置 style
        };
        
        // 如果用 GSAP 直接操作 DOM 会更准确，这里简单用 CSS transition 配合 style binding
        // 但为了 diverse effect，我们可以直接改 style 的 transition-timing-function
        // 下面这行稍微 hack 一下 style 字符串
        const el = document.querySelector('.active-photo-container');
        if(el) {
            gsap.fromTo(el, 
                { x: startX - window.innerWidth/2, y: startY - window.innerHeight/2, scale: 0.1, rotation: 0, opacity: 0.5 },
                { 
                    x: 0, 
                    y: 0, 
                    scale: 1, 
                    rotation: effect.rotation, 
                    opacity: 1, 
                    duration: 1, 
                    ease: effect.ease 
                }
            );
        }
      });
    },

    closePhoto() {
      if (!this.activePhoto) return;
      
      // 反向动画
      const el = document.querySelector('.active-photo-container');
      if(el) {
         gsap.to(el, {
            scale: 0,
            opacity: 0,
            duration: 0.5,
            ease: "power2.in",
            onComplete: () => {
                this.activePhoto = null;
                this.interactionPaused = false;
            }
         });
      } else {
          this.activePhoto = null;
          this.interactionPaused = false;
      }
    },

    handleFileUpload(event) {
      const files = event.target.files;
      if (!files.length) return;
      
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => {
          this.addPhoto(e.target.result);
        };
        reader.readAsDataURL(file);
      });
    },

    toggleFullscreen() {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
        this.isFullscreen = true;
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen();
          this.isFullscreen = false;
        }
      }
    },
    
    onResize() {
        if(this.camera && this.renderer) {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        }
    }
  }
};
</script>

<style scoped>
.scene-container {
  width: 100vw;
  height: 100vh;
  position: relative;
  overflow: hidden;
  background: black;
}
.loading {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #ffd700;
  font-size: 24px;
  font-family: sans-serif;
  z-index: 50;
}
.ui-layer {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.controls {
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 20px;
  pointer-events: auto;
}
.btn {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: white;
  padding: 10px 20px;
  border-radius: 30px;
  backdrop-filter: blur(5px);
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
  text-transform: uppercase;
  letter-spacing: 1px;
}
.btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(255, 255, 255, 0.2);
}
.active-photo-container {
  position: absolute;
  pointer-events: auto;
  z-index: 100;
  border-radius: 12px;
  box-shadow: 0 0 50px rgba(255, 215, 0, 0.6); /* 金色光晕 */
  padding: 10px;
  background: rgba(255, 255, 255, 0.95);
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: zoom-out;
}
.photo-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 8px;
}
.active-photo-container::before {
    content: '';
    position: absolute;
    top: -20px;
    left: -20px;
    right: -20px;
    bottom: -20px;
    background: radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 70%);
    z-index: -1;
    animation: glow 2s infinite alternate;
}
@keyframes glow {
    from { opacity: 0.5; transform: scale(0.9); }
    to { opacity: 1; transform: scale(1.1); }
}
/* Vue transition wrapper */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s;
}
.fade-enter, .fade-leave-to {
  opacity: 0;
}
</style>
