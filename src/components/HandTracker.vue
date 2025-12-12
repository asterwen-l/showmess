<template>
  <div class="hand-tracker">
    <!-- 视频用于 MediaPipe 处理，canvas 用于调试绘制（可选） -->
    <video ref="video" class="input_video" playsinline></video>
    <canvas ref="canvas" class="output_canvas" width="320" height="240"></canvas>
  </div>
</template>

<script>
import { Hands } from '@mediapipe/hands';
import { Camera } from '@mediapipe/camera_utils';
import { drawConnectors, drawLandmarks } from '@mediapipe/drawing_utils';

export default {
  name: 'HandTracker',
  data() {
    return {
      camera: null,
      hands: null,
    };
  },
  mounted() {
    this.initMediaPipe();
  },
  beforeDestroy() {
    if (this.camera) {
      this.camera.stop();
    }
    if (this.hands) {
      this.hands.close();
    }
  },
  methods: {
    initMediaPipe() {
      const videoElement = this.$refs.video;

      this.hands = new Hands({
        locateFile: (file) => {
          return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
        },
      });

      this.hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5,
      });

      this.hands.onResults(this.onResults);

      this.camera = new Camera(videoElement, {
        onFrame: async () => {
          if (this.hands) {
            await this.hands.send({ image: videoElement });
          }
        },
        width: 640,
        height: 480,
      });

      this.camera.start();
    },

    onResults(results) {
      // 避免使用可选链 ?.
      if (!results || !results.multiHandLandmarks || results.multiHandLandmarks.length === 0) {
        return;
      }

      const landmarks = results.multiHandLandmarks[0];
      
      // 简单的绘制用于调试
      this.drawDebug(results);

      // 1. 检测手掌中心位置 (归一化坐标 0-1)
      // 使用 0 (Wrist) 和 9 (Middle Finger MCP) 的中点作为手掌中心近似
      const wrist = landmarks[0];
      const middleMcp = landmarks[9];
      const centerX = (wrist.x + middleMcp.x) / 2;
      const centerY = (wrist.y + middleMcp.y) / 2;

      // 翻转 X 轴以匹配镜像效果
      this.$emit('position-change', { x: 1 - centerX, y: centerY });

      // 2. 检测手势状态 (张开 vs 握拳)
      const isHandOpen = this.checkHandOpen(landmarks);
      const state = isHandOpen ? 'sphere' : 'tree';
      this.$emit('state-change', state);

      // 3. 检测捏合 (食指尖 8 和 拇指尖 4)
      const thumbTip = landmarks[4];
      const indexTip = landmarks[8];
      const distance = this.calculateDistance(thumbTip, indexTip);
      
      const isPinching = distance < 0.05; // 阈值需要根据实际调整
      
      // 计算捏合点的屏幕坐标 (同样需要翻转 X)
      const pinchX = (thumbTip.x + indexTip.x) / 2;
      const pinchY = (thumbTip.y + indexTip.y) / 2;

      this.$emit('pinch-change', {
        isPinching: isPinching,
        position: { x: 1 - pinchX, y: pinchY }
      });
    },

    checkHandOpen(landmarks) {
      // 简单算法：指尖是否远离指根 (PIP关节)
      // 拇指(4) 对比 IP(3) - 拇指比较特殊，用 x 坐标或距离判断
      // 食指(8) 对比 PIP(6)
      // 中指(12) 对比 PIP(10)
      // 无名指(16) 对比 PIP(14)
      // 小指(20) 对比 PIP(18)

      let extendedFingers = 0;

      // 食指
      if (landmarks[8].y < landmarks[6].y) extendedFingers++;
      // 中指
      if (landmarks[12].y < landmarks[10].y) extendedFingers++;
      // 无名指
      if (landmarks[16].y < landmarks[14].y) extendedFingers++;
      // 小指
      if (landmarks[20].y < landmarks[18].y) extendedFingers++;

      // 拇指判断 (根据手掌方向比较复杂，这里简化判断：是否远离食指掌骨)
      // 或者简化为总伸展手指数量 >= 3 则为张开
      return extendedFingers >= 3;
    },

    calculateDistance(p1, p2) {
      return Math.sqrt(
        Math.pow(p1.x - p2.x, 2) + 
        Math.pow(p1.y - p2.y, 2) + 
        Math.pow(p1.z - p2.z, 2)
      );
    },

    drawDebug(results) {
      const canvasCtx = this.$refs.canvas.getContext('2d');
      const canvasElement = this.$refs.canvas;
      
      canvasCtx.save();
      canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);
      canvasCtx.drawImage(
          results.image, 0, 0, canvasElement.width, canvasElement.height);
      
      if (results.multiHandLandmarks) {
        for (let i = 0; i < results.multiHandLandmarks.length; i++) {
            const landmarks = results.multiHandLandmarks[i];
            // 这里因为没有引入 drawing_utils 的全局变量，暂时不画连接线，或者需要 import 进来
            // 简单画几个点
             for (let j = 0; j < landmarks.length; j++) {
                const x = landmarks[j].x * canvasElement.width;
                const y = landmarks[j].y * canvasElement.height;
                canvasCtx.beginPath();
                canvasCtx.arc(x, y, 2, 0, 2 * Math.PI);
                canvasCtx.fillStyle = '#FF0000';
                canvasCtx.fill();
             }
        }
      }
      canvasCtx.restore();
    }
  }
};
</script>

<style scoped>
.hand-tracker {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 100;
  width: 160px; /* 小窗口展示 */
  height: 120px;
  border: 1px solid #333;
  background: #000;
}
.input_video {
  display: none;
}
.output_canvas {
  width: 100%;
  height: 100%;
  transform: scaleX(-1); /* 镜像显示 */
}
</style>
