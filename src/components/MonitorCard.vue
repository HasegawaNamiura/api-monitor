<template>
  <div class="monitor-card">
    <h2>服務名稱：{{ serviceName }}</h2> 
    
    <p>狀態：
      <span :class="statusClass">{{ status }}</span>
    </p>

    <p>延遲時間：{{ latency }} ms</p>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

// ----------------------------------------------------
// 1. 響應式狀態 (使用 ref() 宣告)
// 這些變數的值如果改變，畫面會自動更新！
const serviceName = ref('使用者服務'); 
const status = ref('Healthy'); 
const latency = ref(50); // 延遲 50 毫秒
// ----------------------------------------------------

// 2. 計算屬性 (computed)：根據其他狀態計算出的新狀態
// 這是一個 JavaScript 函數，但 Vue 會自動追蹤 status 的變化
const statusClass = computed(() => {
  if (status.value === 'Healthy') {
    return 'status-healthy'; // 如果是 Healthy，套用綠色樣式
  } else if (status.value === 'Degraded') {
    return 'status-warning'; // 如果是 Degraded，套用黃色樣式
  } else {
    return 'status-critical'; // 否則套用紅色樣式
  }
});

// 3. 測試函式 (改變狀態)
const toggleStatus = () => {
  // 核心：改變 ref() 的值時，必須使用 .value
  if (status.value === 'Healthy') {
    status.value = 'Degraded';
    latency.value = 350;
  } else {
    status.value = 'Healthy';
    latency.value = 50;
  }
};
</script>

<style scoped>
.monitor-card {
  border: 1px solid #ccc;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 20px;
  max-width: 300px;
  box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.1);
}
.status-healthy {
  color: green;
  font-weight: bold;
}
.status-warning {
  color: orange;
  font-weight: bold;
}
.status-critical {
  color: red;
  font-weight: bold;
}
</style>