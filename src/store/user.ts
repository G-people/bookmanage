import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    name: '',
    id: '',
    isLoggedIn: false
  }),
  actions: {
    login(name: string, id: string) {
      this.name = name
      this.id = id
      this.isLoggedIn = true
    },
    logout() {
      this.name = ''
      this.id = ''
      this.isLoggedIn = false
    }
  }
})