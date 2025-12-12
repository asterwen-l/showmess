<template>
  <div id="app">
    <ChristmasTree
      ref="tree"
      :hand-state="handState"
      :hand-position="handPosition"
      :is-pinching="isPinching"
      :pinch-position="pinchPosition"
    />
    <HandTracker
      @state-change="onHandStateChange"
      @position-change="onHandPositionChange"
      @pinch-change="onPinchChange"
    />
    <div class="instructions">
      <p>🎄 粒子圣诞树互动指南 🎄</p>
      <p>🖐️ <b>张开手掌</b>：变成球体并旋转</p>
      <p>✊ <b>握拳</b>：变回圣诞树</p>
      <p>👌 <b>捏合手指</b>：选中并查看照片</p>
    </div>
  </div>
</template>

<script>
import ChristmasTree from './components/ChristmasTree.vue';
import HandTracker from './components/HandTracker.vue';

export default {
  name: 'App',
  components: {
    ChristmasTree,
    HandTracker,
  },
  data() {
    return {
      handState: 'tree', // 'tree' (fist/default) or 'sphere' (open hand)
      handPosition: { x: 0.5, y: 0.5 },
      isPinching: false,
      pinchPosition: { x: 0, y: 0 },
    };
  },
  methods: {
    onHandStateChange(state) {
      this.handState = state;
    },
    onHandPositionChange(pos) {
      this.handPosition = pos;
    },
    onPinchChange(payload) {
      this.isPinching = payload.isPinching;
      if (payload.position) {
        this.pinchPosition = payload.position;
      }
    },
  },
};
</script>

<style>
#app {
  width: 100vw;
  height: 100vh;
  position: relative;
  background-color: #000;
}
.instructions {
  position: absolute;
  bottom: 20px;
  left: 20px;
  color: white;
  background: rgba(0, 0, 0, 0.5);
  padding: 15px;
  border-radius: 8px;
  pointer-events: none;
  font-family: sans-serif;
}
p {
  margin: 5px 0;
}
</style>
