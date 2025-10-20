<template>
  <div>
    <Navbar />
    <div class="container">
      <div class="card">
        <button class="btn" @click="$router.back()">Back</button>
        <h2>{{ course?.title || 'Course' }}</h2>
        <div class="small">Materials</div>
        <ul>
          <li v-for="m in course?.materials || []" :key="m">{{ m }}</li>
        </ul>

        <h3>Assignments</h3>
        <div v-for="a in course?.assignments || []" :key="a.id" class="card">
          <strong>{{ a.title }}</strong>
          <div class="small">Due: {{ a.due }}</div>
          <AssignmentSubmit :courseId="course.id" :assignment="a" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Navbar from './Navbar.vue'
import AssignmentSubmit from './AssignmentSubmit.vue'
import api from '../api/mockApi'

export default {
  components: { Navbar, AssignmentSubmit },
  data(){ return { course: null } },
  async created() {
    const cid = this.$route.params.id
    this.course = await api.fetchCourse(cid)
  }
}
</script>
