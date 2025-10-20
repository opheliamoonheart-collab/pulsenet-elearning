<template>
  <div>
    <div style="max-height:200px; overflow:auto; margin-bottom:8px; border:1px solid #f1f5f9; padding:8px; border-radius:6px;">
      <div v-for="m in messages" :key="m.id" style="margin-bottom:8px">
        <div style="font-weight:600">{{ m.from }}</div>
        <div class="small">{{ m.text }}</div>
      </div>
    </div>

    <div style="display:flex;gap:8px">
      <input v-model="text" @keyup.enter="send" class="input" placeholder="Type a message" />
      <button class="btn" @click="send">Send</button>
    </div>
  </div>
</template>

<script>
export default {
  props: ['messages'],
  data(){ return { text: '' } },
  methods: {
    send() {
      if (!this.text) return
      this.$emit('send', { from: 'me', text: this.text })
      this.text = ''
    }
  }
}
</script>
