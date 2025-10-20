<template>
  <div>
    <Navbar />
    <div class="container">
      <div class="card">
        <h2>Research Projects</h2>
        <div v-if="projects.length===0" class="small">No projects available.</div>
        <div v-for="p in projects" :key="p.id" class="course-item">
          <h4>{{ p.title }}</h4>
          <div class="small">Lead: {{ p.lead }}</div>
          <p>{{ p.summary }}</p>
          <div style="margin-top:8px">
            <button class="btn" @click="join(p.id)">Join</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Navbar from './Navbar.vue'
import api from '../api/mockApi'
export default {
  components: { Navbar },
  data(){ return { projects: [] } },
  async created() {
    this.projects = await api.fetchResearchProjects()
  },
  methods: {
    join(id) { alert('Request to join project ' + id + ' (mocked). Replace with real API call.)') }
  }
}
</script>
