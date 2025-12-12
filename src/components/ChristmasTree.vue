<template>
  <div ref="container" class="scene-container">
    <!-- 悬浮展示照片的容器 -->
    <div v-if="selectedPhoto" class="photo-overlay" :style="{ top: overlayPosition.y + 'px', left: overlayPosition.x + 'px' }">
      <img :src="selectedPhoto" alt="Memory" />
    </div>
  </div>
</template>

<script>
import * as THREE from 'three';
import gsap from 'gsap';

export default {
  name: 'ChristmasTree',
  props: {
    handState: {
      type: String,
      default: 'tree', // 'tree' or 'sphere'
    },
    handPosition: {
      type: Object,
      default: () => ({ x: 0.5, y: 0.5 }),
    },
    isPinching: {
      type: Boolean,
      default: false,
    },
    pinchPosition: {
      type: Object,
      default: () => ({ x: 0, y: 0 }),
    },
  },
  data() {
    return {
      scene: null,
      camera: null,
      renderer: null,
      particles: null, // 普通粒子系统
      photoParticles: [], // 照片粒子对象数组 { mesh, treePos, spherePos }
      animationId: null,
      mouse: new THREE.Vector2(),
      raycaster: new THREE.Raycaster(),
      
      // 粒子配置
      particleCount: 5000,
      photoCount: 50, // 约 1%
      
      // 状态
      currentShapeValue: 0, // 0 = tree, 1 = sphere
      targetShapeValue: 0,
      
      selectedPhoto: null,
      overlayPosition: { x: 0, y: 0 },
    };
  },
  watch: {
    handState(newVal) {
      // 切换形态
      this.targetShapeValue = newVal === 'sphere' ? 1 : 0;
      
      // 使用 GSAP 平滑过渡
      gsap.to(this, {
        currentShapeValue: this.targetShapeValue,
        duration: 1.5,
        ease: 'power2.inOut',
        onUpdate: () => {
          // 在 updateLoop 中处理实际的位置插值
        }
      });
    },
    isPinching(newVal) {
        if (!newVal) {
            this.selectedPhoto = null;
        }
    }
  },
  mounted() {
    this.initThree();
    this.createParticles();
    this.animate();
    
    window.addEventListener('resize', this.onResize);
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.onResize);
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
    // 清理 Three.js 资源...
  },
  methods: {
    initThree() {
      const container = this.$refs.container;
      
      this.scene = new THREE.Scene();
      this.scene.fog = new THREE.FogExp2(0x000000, 0.002);

      this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
      this.camera.position.z = 30;
      this.camera.position.y = 10;
      this.camera.lookAt(0, 5, 0);

      this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      this.renderer.setSize(window.innerWidth, window.innerHeight);
      this.renderer.setPixelRatio(window.devicePixelRatio);
      container.appendChild(this.renderer.domElement);
      
      // 添加一些灯光，虽然 PointsMaterial 不需要，但照片 Mesh 可能需要
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
      this.scene.add(ambientLight);
    },

    createParticles() {
      // 1. 普通粒子
      const geometry = new THREE.BufferGeometry();
      const positions = [];
      const colors = [];
      const treePositions = []; // 存储目标位置
      const spherePositions = [];

      const color1 = new THREE.Color(0x00ff00); // 绿色
      const color2 = new THREE.Color(0xff0000); // 红色
      const color3 = new THREE.Color(0xffff00); // 黄色/金色
      const color4 = new THREE.Color(0xffffff); // 白色雪花

      for (let i = 0; i < this.particleCount; i++) {
        // --- 树形位置 ---
        const rHeight = Math.random(); 
        const maxR = 8 * (1 - rHeight); // 底部半径 8
        const angle = Math.random() * Math.PI * 2 * 5 + rHeight * 20; // 螺旋
        const r = Math.random() * maxR;
        
        const tx = r * Math.cos(angle);
        const ty = rHeight * 20 - 5; // 高度 -5 到 15
        const tz = r * Math.sin(angle);
        
        treePositions.push(tx, ty, tz);

        // --- 球形位置 ---
        const sr = 10; // 球半径
        const sPhi = Math.acos(2 * Math.random() - 1);
        const sTheta = Math.random() * Math.PI * 2;
        
        const sx = sr * Math.sin(sPhi) * Math.cos(sTheta);
        const sy = sr * Math.sin(sPhi) * Math.sin(sTheta) + 5; // 稍微抬高一点
        const sz = sr * Math.cos(sPhi);
        
        spherePositions.push(sx, sy, sz);

        // 初始位置 = 树形
        positions.push(tx, ty, tz);

        // 颜色
        const mixedColor = Math.random() > 0.8 ? (Math.random() > 0.5 ? color2 : color3) : color1;
        if (Math.random() > 0.95) { // 少量白色雪花
             colors.push(color4.r, color4.g, color4.b);
        } else {
             colors.push(mixedColor.r, mixedColor.g, mixedColor.b);
        }
      }

      geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      // 自定义属性存储目标位置
      geometry.setAttribute('targetTree', new THREE.Float32BufferAttribute(treePositions, 3));
      geometry.setAttribute('targetSphere', new THREE.Float32BufferAttribute(spherePositions, 3));

      const material = new THREE.PointsMaterial({ 
        size: 0.2, 
        vertexColors: true,
        blending: THREE.AdditiveBlending,
        transparent: true,
        opacity: 0.8
      });

      this.particles = new THREE.Points(geometry, material);
      this.scene.add(this.particles);

      // 2. 照片粒子 (使用 Mesh 以便更容易检测点击和展示纹理)
      const loader = new THREE.TextureLoader();
      // 使用占位符图片
      const texture = loader.load('https://placehold.co/100x100/orange/white?text=Memory');

      for (let i = 0; i < this.photoCount; i++) {
        // 同样的分布逻辑
        // Tree
        const rHeight = Math.random();
        const maxR = 8 * (1 - rHeight);
        const angle = Math.random() * Math.PI * 2; 
        const r = Math.random() * maxR; // 表面分布
        // 让照片更多分布在表面
        const rSurface = maxR * (0.8 + 0.2 * Math.random()); 
        
        const tx = rSurface * Math.cos(angle);
        const ty = rHeight * 20 - 5;
        const tz = rSurface * Math.sin(angle);

        // Sphere
        const sr = 10;
        const sPhi = Math.acos(2 * Math.random() - 1);
        const sTheta = Math.random() * Math.PI * 2;
        const sx = sr * Math.sin(sPhi) * Math.cos(sTheta);
        const sy = sr * Math.sin(sPhi) * Math.sin(sTheta) + 5;
        const sz = sr * Math.cos(sPhi);

        const planeGeo = new THREE.PlaneGeometry(0.8, 0.8);
        const planeMat = new THREE.MeshBasicMaterial({ 
            map: texture, 
            side: THREE.DoubleSide,
            transparent: true
        });
        const mesh = new THREE.Mesh(planeGeo, planeMat);
        
        mesh.position.set(tx, ty, tz);
        mesh.lookAt(0, ty, 0); // 面向中心或相机? 面向相机在 update 中处理

        this.scene.add(mesh);
        
        this.photoParticles.push({
            mesh,
            treePos: new THREE.Vector3(tx, ty, tz),
            spherePos: new THREE.Vector3(sx, sy, sz),
            // 模拟不同的照片
            imageUrl: `https://placehold.co/300x300/${Math.floor(Math.random()*16777215).toString(16)}/white?text=Memory+${i}`
        });
      }
    },

    animate() {
      this.animationId = requestAnimationFrame(this.animate);

      const time = Date.now() * 0.001;
      
      // 1. 处理旋转 (根据手部位置)
      // handPosition.x 0-1, 0.5 is center. 
      // 映射到旋转速度
      const targetRotationY = (this.handPosition.x - 0.5) * 2; // -1 to 1
      const targetRotationX = (this.handPosition.y - 0.5) * 2;
      
      // 缓慢旋转整个场景或粒子组
      this.scene.rotation.y += 0.005 + targetRotationY * 0.05;
      // 稍微倾斜一点
      this.scene.rotation.x += (targetRotationX * 0.5 - this.scene.rotation.x) * 0.05;

      // 2. 粒子位置插值 (Tree <-> Sphere)
      // 使用 currentShapeValue (0-1) 进行插值
      const positions = this.particles.geometry.attributes.position.array;
      const treePos = this.particles.geometry.attributes.targetTree.array;
      const spherePos = this.particles.geometry.attributes.targetSphere.array;

      for (let i = 0; i < this.particleCount; i++) {
        const idx = i * 3;
        // Lerp x, y, z
        positions[idx] = treePos[idx] * (1 - this.currentShapeValue) + spherePos[idx] * this.currentShapeValue;
        positions[idx + 1] = treePos[idx + 1] * (1 - this.currentShapeValue) + spherePos[idx + 1] * this.currentShapeValue;
        positions[idx + 2] = treePos[idx + 2] * (1 - this.currentShapeValue) + spherePos[idx + 2] * this.currentShapeValue;
        
        // 增加一点噪点浮动
        if (this.currentShapeValue > 0.5) {
             // 球态时的漂浮感
             positions[idx] += Math.sin(time + i) * 0.02;
             positions[idx + 1] += Math.cos(time + i * 0.5) * 0.02;
        }
      }
      this.particles.geometry.attributes.position.needsUpdate = true;

      // 3. 照片粒子插值
      this.photoParticles.forEach(p => {
          p.mesh.position.lerpVectors(p.treePos, p.spherePos, this.currentShapeValue);
          // 始终朝向相机
          p.mesh.lookAt(this.camera.position);
          
          if (this.currentShapeValue > 0.5) {
              p.mesh.position.y += Math.sin(time + p.mesh.id) * 0.01;
          }
      });

      this.renderer.render(this.scene, this.camera);
      
      // 4. 处理捏合选中
      if (this.isPinching) {
          this.checkIntersection();
      }
    },
    
    checkIntersection() {
        // pinchPosition 是 0-1 的屏幕坐标
        this.mouse.x = (this.pinchPosition.x * 2) - 1;
        this.mouse.y = -(this.pinchPosition.y * 2) + 1;
        
        this.raycaster.setFromCamera(this.mouse, this.camera);
        
        // 检测照片粒子
        const meshes = this.photoParticles.map(p => p.mesh);
        const intersects = this.raycaster.intersectObjects(meshes);
        
        if (intersects.length > 0) {
            // 找到最近的
            const hit = intersects[0].object;
            const photoData = this.photoParticles.find(p => p.mesh === hit);
            if (photoData) {
                this.selectedPhoto = photoData.imageUrl;
                // 计算 HTML 覆盖层位置
                const vector = hit.position.clone();
                vector.project(this.camera);
                const x = (vector.x * 0.5 + 0.5) * window.innerWidth;
                const y = (-(vector.y * 0.5) + 0.5) * window.innerHeight;
                this.overlayPosition = { x, y };
            }
        }
    },

    onResize() {
      if (!this.camera || !this.renderer) return;
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
  }
};
</script>

<style scoped>
.scene-container {
  width: 100%;
  height: 100%;
}
.photo-overlay {
  position: absolute;
  transform: translate(-50%, -110%); /* 显示在上方 */
  z-index: 10;
  pointer-events: none;
  background: white;
  padding: 5px;
  border-radius: 4px;
  box-shadow: 0 0 10px rgba(255,255,255,0.5);
}
.photo-overlay img {
  max-width: 200px;
  max-height: 200px;
  display: block;
}
</style>
