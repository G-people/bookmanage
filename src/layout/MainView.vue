<template>
  <el-container class="layout-container">
    <el-header class="header">
      <div class="logo">图书管理系统</div>
      <div class="user-info">
        <span class="welcome-text">
          欢迎 {{ userStore.name }}，ID：{{ userStore.id }}
        </span>
        <el-button type="danger" size="small" @click="handleLogout">登出</el-button>
      </div>
    </el-header>
    
    <el-container>
      <el-aside width="200px" class="aside">
        <el-menu
          router
          :default-active="$route.path"
          class="el-menu-vertical"
        >
          <el-menu-item index="/main/list">
            <span>图书列表展示</span>
          </el-menu-item>
          <el-menu-item index="/main/add">
            <span>新增图书信息</span>
          </el-menu-item>
        </el-menu>
      </el-aside>
      
      <el-main class="main-content">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { useUserStore } from '../store/user'
import { useRouter } from 'vue-router'
import { ElMessageBox, ElMessage } from 'element-plus'

const userStore = useUserStore()
const router = useRouter()

const handleLogout = () => {
  ElMessageBox.confirm(
    '您确定要退出登录并返回首页吗？',
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }
  )
    .then(() => {
      userStore.logout()
      ElMessage.success('已成功登出')
      router.push('/')
    })
    .catch(() => {
    })
}
</script>

<style scoped>
.layout-container {
  height: 100vh;
}

.header {
  background-color: #409eff;
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
}

.logo {
  font-size: 20px;
  font-weight: bold;
}

.user-info {
  display: flex;
  align-items: center;
}

.welcome-text {
  margin-right: 20px;
  font-size: 14px;
}

.aside {
  background-color: #f5f7fa;
  border-right: 1px solid #dcdfe6;
}

.el-menu-vertical {
  border-right: none;
}

.main-content {
  background-color: #fff;
  padding: 20px;
}
</style>