import { defineStore } from 'pinia'
import axios from 'axios'

interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  publishDate: string;
}

export const useBookStore = defineStore('book', {
  state: () => ({
    books: [] as Book[],     
    loading: false            
  }),
  
  getters: {
    totalBooks: (state) => state.books.length
  },

  actions: {
    // 1. 图书列表
    async fetchBooks() {
      this.loading = true;
      try {
        const res = await axios.get('/api/books');
        this.books = res.data;
      } catch (error) {
        console.error('获取图书失败', error);
      } finally {
        this.loading = false;
      }
    },

    // 2. 添加图书
    async addBook(book: Omit<Book, 'id'>) {
      try {
        const res = await axios.post('/api/books/add', book);
        if (res.data.code === 200) {
          await this.fetchBooks();
        }
      } catch (error) {
        console.error('添加图书失败', error);
      }
    },

    // 3. 删除图书 
    async deleteBook(id: number) {
      try {
        const res = await axios.delete(`/api/books/delete/${id}`);
        if (res.data.code === 200) {
          this.books = this.books.filter(item => item.id !== id);
        }
      } catch (error) {
        console.error('删除图书失败', error);
      }
    },

    // 4. 修改图书
    async updateBook(updatedBook: Book) {
      try {
        console.log('【操作日志】Pinia 正在同步修改数据:', updatedBook.title);
        const index = this.books.findIndex(item => item.id === updatedBook.id);
        if (index !== -1) {
          this.books[index] = updatedBook;
        }
      } catch (error) {
        console.error('修改图书失败', error);
      }
    }
  }
})