<script setup lang="ts">
import { ElMessage } from 'element-plus'

import { useCounterStore } from '../stores/counter'

const counterStore = useCounterStore()

function handleClick() {
  counterStore.increment()
  ElMessage.success(`目前計數：${counterStore.count}`)
}
</script>

<template>
  <section class="page">
    <el-card shadow="hover" class="hero-card">
      <template #header>
        <div class="card-header">
          <span>Vue 3 專案已建立</span>
          <el-tag type="success" effect="plain">Ready</el-tag>
        </div>
      </template>

      <div class="hero-content">
        <div>
          <h1>Vue 3 + Vite + TypeScript</h1>
          <p>這個專案已經接好 Vue Router、Pinia 與 Element Plus，可以直接開始開發。</p>
        </div>

        <div class="stats">
          <el-statistic title="Pinia Count" :value="counterStore.count" />
          <el-statistic title="Doubled" :value="counterStore.doubled" />
        </div>
      </div>

      <div class="actions">
        <el-button type="primary" @click="handleClick">測試 Pinia + Element Plus</el-button>
        <el-button tag="router-link" to="/about">前往 About</el-button>
      </div>
    </el-card>
  </section>
</template>
