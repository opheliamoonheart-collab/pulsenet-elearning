<template>
  <div class="nav">
    <div class="header">
      <div class="brand">PulseNet</div>
      <nav style="display:flex;gap:12px">
        <router-link class="link" to="/">Dashboard</router-link>
        <router-link class="link" to="/research">Research</router-link>
      </nav>
    </div>
    <div>
      <template v-if="store.user">
        <span class="small">Hi, {{ store.user.name }}</span>
        <button class="btn" @click="logout" style="margin-left:12px">Logout</button>
      </template>
      <template v-else>
        <router-link class="link" to="/login">Login</router-link>
      </template>
    </div>
  </div>
</template>

<script>
import { useMainStore } from '../store'
import { useRouter } from 'vue-router'
export default {
  setup() {
    const store = useMainStore()
    const router = useRouter()
    function logout() { store.logout(); router.push('/login') }
    return { store, logout }
  }
}
</script>
