<template>
  <el-card>
    <template #header>
      <span>新增图书信息</span>
    </template>
    <el-form :model="bookForm" label-width="120px" style="max-width: 600px">
      <el-form-item label="图书名称">
        <el-input v-model="bookForm.title" placeholder="输入完整书名" />
      </el-form-item>
      <el-form-item label="作者姓名">
        <el-input v-model="bookForm.author" placeholder="输入作者" />
      </el-form-item>
      <el-form-item label="图书定价">
        <el-input-number v-model="bookForm.price" :precision="2" :min="0" />
      </el-form-item>
      <el-form-item label="出版日期">
        <el-date-picker 
          v-model="bookForm.publishDate" 
          type="date" 
          placeholder="选择日期"
          value-format="YYYY-MM-DD" 
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="handleSave">确认提交</el-button>
        <el-button @click="$router.back()">取消并返回</el-button>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import { ElMessage } from 'element-plus'

const router = useRouter()
const bookForm = ref({
  title: '',
  author: '',
  price: 0,
  publishDate: ''
})

const handleSave = async () => {
  if (!bookForm.value.title || !bookForm.value.author) {
    ElMessage.warning('请填写完整的图书信息')
    return
  }
  await axios.post('/api/books/add', bookForm.value)
  ElMessage.success('新图书已入库')
  router.push('/main/list')
}
</script>