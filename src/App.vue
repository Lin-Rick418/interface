<template>
  <el-container class="app-shell">
    <el-header class="app-header">
      <div class="brand">
        <span class="brand-mark">V</span>
        <div>
          <strong>interface</strong>
          <p>Vue 3 Starter</p>
        </div>
      </div>

      <el-menu mode="horizontal" :ellipsis="false" router class="nav-menu">
        <el-menu-item index="/">Home</el-menu-item>
        <el-menu-item index="/about">About</el-menu-item>
      </el-menu>
    </el-header>

    <el-main class="app-main">
      <router-view />
    </el-main>
  </el-container>
</template>
