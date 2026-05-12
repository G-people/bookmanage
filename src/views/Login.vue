<template>
  <div class="login-container">
    <el-card class="login-card">
      <template #header>
        <h2 class="login-title">图书管理系统 - 登录</h2>
      </template>
      <el-form :model="loginForm" label-position="top">
        <el-form-item label="用户名">
          <el-input v-model="loginForm.username" placeholder="请输入 admin" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input 
            v-model="loginForm.password" 
            type="password" 
            placeholder="请输入 123456" 
            show-password 
            @keyup.enter="handleLogin"
          />
        </el-form-item>
        <el-button type="primary" @click="handleLogin" class="login-btn">
          立即登录
        </el-button>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../store/user'
import { ElMessage } from 'element-plus'
import axios from 'axios'

const router = useRouter()
const userStore = useUserStore()
const loginForm = ref({ username: '', password: '' })

const handleLogin = async () => {
  try {
    const res = await axios.post('/api/login', loginForm.value)
    if (res.data.code === 200) {
      userStore.login('耿紫燕', '2024140040140') 
      ElMessage.success('登录成功')
      router.push('/main/list')
    } else {
      ElMessage.error(res.data.message)
    }
  } catch (error) {
    ElMessage.error('Mock 接口请求失败，请检查 main.ts 是否引入了 mock.ts')
  }
}
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
.login-card {
  width: 400px;
  border-radius: 12px;
}
.login-title {
  text-align: center;
  margin: 0;
  color: #409EFF;
}
.login-btn {
  width: 100%;
}
</style>