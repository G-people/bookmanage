<template>
  <el-card>
    <template #header>
      <span>修改图书信息 (ID: {{ $route.params.id }})</span>
    </template>
    <el-form :model="editForm" label-width="120px" style="max-width: 600px">
      <el-form-item label="图书名称">
        <el-input v-model="editForm.title" />
      </el-form-item>
      <el-form-item label="作者姓名">
        <el-input v-model="editForm.author" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="submitUpdate">保存修改</el-button>
        <el-button @click="$router.push('/main/list')">放弃修改</el-button>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'
import { ElMessage, ElMessageBox } from 'element-plus'

const route = useRoute()
const router = useRouter()
const editForm = ref({ id: 0, title: '', author: '' })

onMounted(async () => {
  const res = await axios.get('/api/books')
  const book = res.data.find((item: any) => item.id == route.params.id)
  if (book) {
    editForm.value = { ...book }
  } else {
    ElMessage.error('未找到该图书数据')
    router.push('/main/list')
  }
})

const submitUpdate = () => {
  ElMessageBox.confirm('确定要更新该图书的信息吗？', '确认操作').then(async () => {
    await axios.post('/api/books/update', editForm.value)
    ElMessage.success('更新成功')
    router.push('/main/list')
  }).catch(() => {})
}
</script>