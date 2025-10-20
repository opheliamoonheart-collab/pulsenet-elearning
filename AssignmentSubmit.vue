<template>
  <div>
    <div class="small">Submit your work</div>
    <textarea v-model="content" class="input" placeholder="Write notes or paste link to uploaded file..."></textarea>
    <div style="margin-top:8px">
      <button class="btn" @click="submit">Submit</button>
      <span v-if="status" class="small" style="margin-left:10px">{{ status }}</span>
    </div>
  </div>
</template>

<script>
import { useMainStore } from '../store'
export default {
  props: ['courseId','assignment'],
  data(){ return { content:'', status:'' } },
  setup() {
    const store = useMainStore()
    return { store }
  },
  methods: {
    async submit() {
      if (!this.content) return alert('Enter something to submit')
      this.status = 'Submitting...'
      const res = await this.store.submitAssignment(this.courseId, { assignmentId: this.assignment.id, content: this.content })
      if (res && res.ok) {
        this.status = 'Submitted ✔'
        this.content = ''
      } else {
        this.status = 'Failed'
      }
    }
  }
}
</script>
