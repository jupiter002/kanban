<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { createBoard, getBoards } from '@/api/boards'
import { useAsync } from '@/composables/useAsync'

const { data: boards, run: loadBoards } = useAsync(getBoards)

const title = ref('')
const description = ref('')

const {
    loading: creating,
    error: createError,
    run: runCreate,
} = useAsync(() => createBoard({ title: title.value, description: description.value }), {
    successMessage: '보드를 만들었습니다.',
})

async function handleCreate() {
    await runCreate()
    if (createError.value) return

    title.value = ''
    description.value = ''
    await loadBoards()
}
onMounted(loadBoards)
</script>

<template>
    <main>
        <h1>내 보드</h1>
        <form @submit.prevent="handleCreate">
            <input v-model="title" placeholder="보드 제목" maxlength="100">
            <textarea v-model="description" placeholder="보드 내용"></textarea>
            <button :disabled="creating">생성</button>
        </form>
        <p v-if="boards?.length === 0">아직 보드가 없습니다.</p>

        <ul v-else>
            <li v-for="board in boards" :key="board.id">
                <strong v-if="board.title">{{board.title}}</strong>
                <p v-if="board.description">{{board.description}}</p>
            </li>
        </ul>
    </main>
</template>