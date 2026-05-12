<template>
  <div>
    <el-card class="box-card">
      <div class="search-bar">
        <el-input v-model="searchTitle" placeholder="搜索书名" class="search-input" clearable />
        <el-input v-model="searchAuthor" placeholder="搜索作者" class="search-input" clearable />
        <el-button type="primary" @click="currentPage = 1">查询</el-button>
        <el-button @click="resetSearch">重置</el-button>
      </div>

      <el-table :data="pagedData" stripe border style="width: 100%; margin-top: 20px;">
        <el-table-column prop="title" label="书名" min-width="150" />
        <el-table-column prop="author" label="作者" width="120" />
        <el-table-column prop="price" label="价格(元)" width="100">
          <template #default="scope">
            ￥{{ scope.row.price }}
          </template>
        </el-table-column>
        <el-table-column prop="publishDate" label="出版日期" width="150" />
        <el-table-column label="操作" width="180">
          <template #default="scope">
            <el-button size="small" @click="$router.push('/main/edit/' + scope.row.id)">编辑</el-button>
            <el-button size="small" type="danger" @click="handleDelete(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-container">
        <el-pagination
          background
          layout="total, prev, pager, next"
          :total="filteredBooks.length"
          v-model:current-page="currentPage"
          :page-size="pageSize"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'
import { ElMessage, ElMessageBox } from 'element-plus'

interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  publishDate: string;
}

const books = ref<Book[]>([])
const searchTitle = ref('')
const searchAuthor = ref('')
const currentPage = ref(1)
const pageSize = 8

const fetchBooks = async () => {
  const res = await axios.get('/api/books')
  books.value = res.data
}

const resetSearch = () => {
  searchTitle.value = ''
  searchAuthor.value = ''
  currentPage.value = 1
}

const filteredBooks = computed(() => {
  return books.value.filter(b => 
    b.title.toLowerCase().includes(searchTitle.value.toLowerCase()) && 
    b.author.toLowerCase().includes(searchAuthor.value.toLowerCase())
  )
})

const pagedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return filteredBooks.value.slice(start, start + pageSize)
})

const handleDelete = (row: Book) => {
  ElMessageBox.confirm(`确定要删除《${row.title}》吗？`, '警告', {
    type: 'warning',
    confirmButtonText: '确定',
    cancelButtonText: '取消'
  }).then(async () => {
    await axios.delete(`/api/books/delete/${row.id}`)
    ElMessage.success('图书已成功删除')
    fetchBooks()
  }).catch(() => {})
}

onMounted(fetchBooks)
</script>

<style scoped>
.search-bar { display: flex; gap: 10px; margin-bottom: 20px; }
.search-input { width: 220px; }
.pagination-container { margin-top: 20px; display: flex; justify-content: flex-end; }
</style>