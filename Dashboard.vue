<template>
  <div>
    <Navbar />
    <div class="container">
      <div class="card header" style="justify-content:space-between">
        <div>
          <h2>Dashboard</h2>
          <div class="small">Welcome to the platform — access materials, submit assignments, chat, and manage research.</div>
        </div>
        <div v-if="!store.user" style="align-self:center">
          <router-link class="link" to="/login">Login to continue</router-link>
        </div>
      </div>

      <div class="grid">
        <div>
          <div class="card">
            <h3>Courses</h3>
            <CourseList :courses="store.courses" />
          </div>

          <div class="card">
            <h3>Assignments</h3>
            <div v-if="store.courses.length===0" class="small">No courses loaded.</div>
            <div v-for="c in store.courses" :key="c.id" class="course-item">
              <strong>{{ c.title }}</strong>
              <div class="small">Assignments: {{ c.assignments.length }}</div>
              <router-link class="link" :to="`/course/${c.id}`">Open course</router-link>
            </div>
          </div>
        </div>

        <div>
          <div class="card">
            <h3>Chat</h3>
            <Chat :messages="store.messages" @send="sendMsg" />
          </div>

          <div class="card">
            <h3>Quick links</h3>
            <div><router-link class="link" to="/research">Research projects</router-link></div>
            <div class="small" style="margin-top:8px">This is a lightweight prototype. Replace mock API with your backend for persistence.</div>
          </div>
        </div>
      </div>

      <div class="footer">Built with Vue 3 + Vite — PulseNet prototype</div>
    </div>
  </div>
</template>

<script>
import Navbar from './Navbar.vue'
import CourseList from './CourseList.vue'
import Chat from './Chat.vue'
import { useMainStore } from '../store'

export default {
  components: { Navbar, CourseList, Chat },
  setup() {
    const store = useMainStore()
    // load courses if user already logged in
    const user = JSON.parse(localStorage.getItem('user') || 'null')
    if (user && !store.user) {
      store.user = user
      store.loadCourses()
      store.fetchMessages && store.fetchMessages()
    }
    if (!store.courses.length && store.user) store.loadCourses()
    return { store }
  },
  methods: {
    sendMsg(payload) {
      this.store.sendMessage(payload)
    }
  }
}
</script>
