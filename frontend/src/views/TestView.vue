<script setup lang="ts">
import { onMounted } from 'vue'
import { useAlertStore } from '@/stores/alert'
import { useAsync } from '@/composables/useAsync'
import { fetchJson } from '@/api/client'

const alertStore = useAlertStore()

const { data, run: fetchHello } = useAsync(() => fetchJson<{ message: string }>('/api/hello'), {
  successMessage: '데이터를 불러왔습니다.',
})
const { run: fetchNotFound } = useAsync(() => fetchJson('/api/not-found'))
// 서버 응답 없이 로딩 오버레이만 확인하기 위한 1.5초 대기
const { run: fakeSlow } = useAsync(() => new Promise((resolve) => setTimeout(resolve, 1500)))

onMounted(fetchHello)
</script>

<template>
  <main class="container">
    <h1 class="hello-msg">{{ data?.message }}</h1>

    <section class="buttons">
      <button @click="alertStore.success('저장되었습니다.')">success</button>
      <button @click="alertStore.info('새 카드가 추가되었습니다.')">info</button>
      <button @click="alertStore.warning('저장하지 않은 변경사항이 있습니다.')">warning</button>
      <button @click="alertStore.error('알 수 없는 오류', { title: '에러' })">error</button>
      <button @click="fetchHello">/api/hello 호출</button>
      <button @click="fetchNotFound">404 호출</button>
      <button @click="fakeSlow">로딩 1.5초</button>
    </section>
  </main>
</template>

<style scoped>
.buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
}
</style>
