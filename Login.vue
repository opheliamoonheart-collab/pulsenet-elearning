<template>
  <div class="container">
    <div class="card" style="max-width:420px;margin:0 auto">
      <h2>Login / Join</h2>
      <p class="small">Type a username to start (mocked).</p>
      <input v-model="username" class="input" placeholder="username"/>
      <div style="margin-top:12px;display:flex;gap:8px">
        <button class="btn" @click="doLogin">Continue</button>
        <button class="btn" style="background:#9ca3af" @click="demo">Demo</button>
      </div>
    </div>
  </div>
</template>

<script>
import { useMainStore } from '../store'
import { useRouter } from 'vue-router'

export default {
  data(){ return { username: '' } },
  setup() {
    const store = useMainStore()
    const router = useRouter()
    return { store, router }
  },
  methods: {
    async doLogin() {
      if (!this.username) return alert('enter a username')
      await this.store.login(this.username)
      this.router.push('/')
    },
    async demo() {
      await this.store.login('alice')
      this.router.push('/')
    }
  }
}
</script>
