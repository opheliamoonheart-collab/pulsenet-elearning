<template>
  <div>
    <div v-if="!courses || courses.length===0" class="small">No courses to show.</div>
    <div v-for="c in courses" :key="c.id" class="course-item">
      <h4>{{ c.title }}</h4>
      <div class="small">Materials: {{ c.materials.length }}</div>
      <div style="margin-top:8px">
        <router-link :to="`/course/${c.id}`" class="link">Open</router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: ['courses']
}
</script>
