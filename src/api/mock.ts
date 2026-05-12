import Mock from 'mockjs'

Mock.mock('/api/login', 'post', (options: any) => {
  const { username, password } = JSON.parse(options.body)
  if (username === 'admin' && password === '123456') {
    return { 
      code: 200, 
      message: '登录成功',
      data: { token: 'mock-token-12345' } 
    }
  }
  return { code: 401, message: '用户名或密码错误' }
})

// 模拟图书初始数据池
let bookList = Mock.mock({
  'list|20-30': [{
    'id|+1': 1,
    'title': '@ctitle(3, 8)',
    'author': '@cname',      
    'price|20-100.2': 1,    
    'publishDate': '@date'   
  }]
}).list

Mock.mock('/api/books', 'get', () => {
  return bookList
})

Mock.mock('/api/books/add', 'post', (options: any) => {
  const newBook = JSON.parse(options.body)
  const item = { id: Date.now(), ...newBook }
  bookList.unshift(item)
  
  console.log('【操作日志】成功添加新图书:', item.title)
  return { code: 200, message: '添加成功' }
})

Mock.mock(/\/api\/books\/delete/, 'delete', (options: any) => {
  const urlParts = options.url.split('/')
  const id = parseInt(urlParts[urlParts.length - 1])

  const index = bookList.findIndex((item: any) => item.id === id)
  if (index !== -1) {
    const deletedTitle = bookList[index].title
    bookList.splice(index, 1)
    console.log('【操作日志】成功删除图书，ID:', id, '书名:', deletedTitle)
    return { code: 200, message: '删除成功' }
  }
  return { code: 404, message: '未找到该图书' }
})

Mock.mock('/api/books/update', 'post', (options: any) => {
  const updatedBook = JSON.parse(options.body)
  const index = bookList.findIndex((item: any) => item.id === updatedBook.id)
  
  if (index !== -1) {
    bookList[index] = { ...bookList[index], ...updatedBook }
    console.log('【操作日志】成功修改图书信息，ID:', updatedBook.id)
    return { code: 200, message: '修改成功' }
  }
  return { code: 404, message: '修改失败，未找到原数据' }
})