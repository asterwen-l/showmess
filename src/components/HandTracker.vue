<template>
  <div class="hand-tracker" :class="{ 'minimized': minimized }">
    <div class="header">
      <span>📷 视觉控制</span>
      <button @click="minimized = !minimized">{{ minimized ? '+' : '-' }}</button>
    </div>
    <div class="video-container" v-show="!minimized">
      <video ref="video" class="input_video" playsinline></video>
      <canvas ref="canvas" class="output_canvas"></canvas>
    </div>
    <div class="status" v-show="!minimized">
      状态: {{ statusText }}
    </div>
  </div>
</template>

<script>
import { Hands } from '@mediapipe/hands';
import { Camera } from '@mediapipe/camera_utils';

export default {
  name: 'HandTracker',
  data() {
    return {
      camera: null,
      hands: null,
      minimized: false,
      statusText: '初始化中...',
      // 平滑处理缓冲
      history: {
        x: [],
        y: []
      },
      lastState: 'tree',
      frameCount: 0
    };
  },
  mounted() {
    this.initMediaPipe();
  },
  beforeDestroy() {
    if (this.camera) this.camera.stop();
    if (this.hands) this.hands.close();
  },
  methods: {
    initMediaPipe() {
      const videoElement = this.$refs.video;

      this.hands = new Hands({
        locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
      });

      this.hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.6, // 提高置信度
        minTrackingConfidence: 0.6,
      });

      this.hands.onResults(this.onResults);

      this.camera = new Camera(videoElement, {
        onFrame: async () => {
          if (this.hands) await this.hands.send({ image: videoElement });
        },
        width: 320, // 降低分辨率以提高性能
        height: 240,
      });

      this.camera.start();
    },

    onResults(results) {
      if (!results.multiHandLandmarks || results.multiHandLandmarks.length === 0) {
        this.statusText = '未检测到手';
        return;
      }

      const landmarks = results.multiHandLandmarks[0];
      this.drawDebug(results);

      // 1. 计算手掌中心 (平滑处理)
      const wrist = landmarks[0];
      const middleMcp = landmarks[9];
      const rawX = 1 - (wrist.x + middleMcp.x) / 2; // 镜像翻转
      const rawY = (wrist.y + middleMcp.y) / 2;

      const smoothPos = this.smoothPosition(rawX, rawY);
      this.$emit('position-change', smoothPos);

      // 2. 状态检测
      // 计算手指伸展情况
      const fingersExtended = this.countExtendedFingers(landmarks);
      
      // 捏合检测 (拇指尖4 和 食指尖8)
      const thumbTip = landmarks[4];
      const indexTip = landmarks[8];
      const pinchDist = this.getDistance(thumbTip, indexTip);
      const isPinching = pinchDist < 0.04; // 阈值

      // 状态机逻辑
      let currentState = this.lastState;
      let uiStatus = '';

      if (isPinching) {
        // 捏合优先级最高
        currentState = 'pinch';
        uiStatus = '👌 捏合选中';
        
        // 发送捏合的具体位置 (屏幕坐标)
        const pinchX = 1 - (thumbTip.x + indexTip.x) / 2;
        const pinchY = (thumbTip.y + indexTip.y) / 2;
        this.$emit('pinch-change', { 
            isPinching: true, 
            position: { x: pinchX, y: pinchY } 
        });
      } else {
        // 解除捏合
        this.$emit('pinch-change', { isPinching: false });

        // 判断握拳 vs 张开
        // 握拳: 伸展手指 < 2
        // 张开: 伸展手指 >= 3
        if (fingersExtended < 2) {
            currentState = 'tree'; // 握拳 -> 聚合成树
            uiStatus = '✊ 聚合 (树)';
        } else if (fingersExtended >= 3) {
            currentState = 'scatter'; // 张开 -> 散开
            uiStatus = '🖐️ 散开 (旋转)';
        }
      }

      this.lastState = currentState;
      this.statusText = uiStatus;
      this.$emit('state-change', currentState);
    },

    smoothPosition(x, y) {
      const historyLen = 5;
      this.history.x.push(x);
      this.history.y.push(y);
      if (this.history.x.length > historyLen) this.history.x.shift();
      if (this.history.y.length > historyLen) this.history.y.shift();

      const avgX = this.history.x.reduce((a, b) => a + b, 0) / this.history.x.length;
      const avgY = this.history.y.reduce((a, b) => a + b, 0) / this.history.y.length;
      return { x: avgX, y: avgY };
    },

    countExtendedFingers(landmarks) {
      let count = 0;
      // 拇指 (比较 x 坐标，取决于左右手，这里简化用指尖和指节的距离比对)
      // 使用更通用的向量点积或简单的坐标比较
      // 这里简化：如果拇指尖距离小指根部比拇指关节远
      if (this.getDistance(landmarks[4], landmarks[17]) > 0.15) count++; // 宽松判断

      // 其他四指 (指尖y < 指根y) 注意坐标系 y 向下
      if (landmarks[8].y < landmarks[6].y) count++;
      if (landmarks[12].y < landmarks[10].y) count++;
      if (landmarks[16].y < landmarks[14].y) count++;
      if (landmarks[20].y < landmarks[18].y) count++;
      return count;
    },

    getDistance(p1, p2) {
        return Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));
    },

    drawDebug(results) {
      const canvas = this.$refs.canvas;
      const ctx = canvas.getContext('2d');
      canvas.width = 320;
      canvas.height = 240;
      
      ctx.save();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.scale(-1, 1); // 镜像绘制
      ctx.translate(-canvas.width, 0);
      
      // 只画关键点
      if (results.multiHandLandmarks) {
        for (const landmarks of results.multiHandLandmarks) {
            for (const lm of landmarks) {
                ctx.beginPath();
                ctx.arc(lm.x * canvas.width, lm.y * canvas.height, 3, 0, 2 * Math.PI);
                ctx.fillStyle = '#00FF00';
                ctx.fill();
            }
        }
      }
      ctx.restore();
    }
  }
};
</script>

<style scoped>
.hand-tracker {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 1000;
  background: rgba(0, 0, 0, 0.8);
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: white;
  overflow: hidden;
  width: 200px;
  transition: width 0.3s;
}
.hand-tracker.minimized {
  width: 140px;
}
.header {
  padding: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(255, 255, 255, 0.1);
  font-size: 12px;
}
.header button {
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  font-size: 16px;
}
.video-container {
  position: relative;
  width: 100%;
  height: 150px;
}
.input_video { display: none; }
.output_canvas {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.status {
  padding: 8px;
  font-size: 12px;
  text-align: center;
  color: #42b983;
}
</style>
