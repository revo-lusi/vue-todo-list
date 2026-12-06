<!-- <script setup>
import { ref, computed } from 'vue'

const newTask = ref('')
const tasks = ref([])
// const filteredTasks = ref(tasks.value)
const activeFilter = ref('all')

const filteredTasks = computed(() => {
  if (activeFilter.value === 'completed') {
    return tasks.value.filter((task) => task.completed)
  }
  if (activeFilter.value === 'incompleted') {
    return tasks.value.filter((task) => !task.completed)
  }
  if (activeFilter.value === 'favorite') {
    return tasks.value.filter((task) => task.favorite)
  }
  return tasks.value
})

function addTask() {
  if (newTask.value.trim() !== '') {
    tasks.value.push({
      id: Date.now(),
      text: newTask.value.trim(),
      completed: false,
      favorite: false,
    })
    newTask.value = ''
  }
}

function editTask(taskId) {
  const taskTarget = tasks.value.find((task) => task.id == taskId)
  const editedTask = prompt('Edit this task:', taskTarget.text)
  if (editedTask !== null) {
    taskTarget.text = editedTask
  }
}

function removeTask(taskId) {
  if (confirm('Yakin ingin menghapus task ini?')) {
    tasks.value = tasks.value.filter((task) => task.id !== taskId)
  }
}
</script> -->
<script setup>
import { ref, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useTodoStore } from '@/stores/todo'

const todoStore = useTodoStore()
const { tasks } = storeToRefs(todoStore)

const newTask = ref('')
const activeFilter = ref('all')

const filteredTasks = computed(() => {
  if (activeFilter.value === 'completed') {
    return tasks.value.filter((task) => task.completed)
  }
  if (activeFilter.value === 'incompleted') {
    return tasks.value.filter((task) => !task.completed)
  }
  if (activeFilter.value === 'favorite') {
    return tasks.value.filter((task) => task.favorite)
  }
  return tasks.value
})

function handleAddTask() {
  todoStore.addTask(newTask.value)
  newTask.value = ''
}

function handleEditTask(taskId) {
  const taskTarget = tasks.value.find((task) => task.id === taskId)
  const editedTask = prompt('Edit this task:', taskTarget.text)
  if (editedTask !== null) {
    todoStore.editTask(taskId, editedTask)
  }
}

function handleRemoveTask(taskId) {
  if (confirm('Yakin ingin menghapus task ini?')) {
    todoStore.removeTask(taskId)
  }
}
</script>

<template>
  <div class="wrapper mx-auto w-full max-w-xl px-5 pt-10 pb-6 sm:px-6 sm:py-10">
    <div
      class="rounded-2xl border border-slate-200 bg-white p-4 shadow-xl shadow-slate-200/60 sm:p-8"
    >
      <h1
        class="mb-1.5 text-center text-2xl font-bold tracking-tight text-slate-900 sm:mb-2 sm:text-4xl"
      >
        Todo List
      </h1>
      <p class="mb-5 text-center text-xs text-slate-500 sm:mb-6 sm:text-sm">
        Keep track of the things you want to get done.
      </p>

      <!-- Input Row -->
      <div class="input-row flex flex-col gap-2 sm:flex-row">
        <input
          class="min-w-0 flex-1 rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100 sm:px-4 sm:py-3 sm:text-base"
          type="text"
          name="newTask"
          id="newTask"
          v-model="newTask"
          placeholder="Add task here..."
          @keydown.enter="handleAddTask"
        />
        <button
          class="w-full rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:bg-slate-300 sm:w-auto sm:py-3 sm:text-base"
          @click="handleAddTask"
          :disabled="newTask.trim() === ''"
        >
          Add
        </button>
      </div>

      <!-- Categories Filter (Grid 2 kolom di HP, Flex sejajar di tablet/desktop) -->
      <div
        class="categories my-4 grid grid-cols-2 gap-2 text-center text-xs font-bold sm:flex sm:flex-wrap sm:text-sm"
      >
        <button
          type="button"
          @click="activeFilter = 'all'"
          :class="
            activeFilter === 'all'
              ? 'bg-blue-600 text-white ring-2 ring-blue-300'
              : 'bg-blue-100 text-blue-800 hover:bg-blue-600 hover:text-white'
          "
          class="rounded-lg px-3 py-2.5 transition sm:flex-1 sm:px-4"
        >
          All
        </button>
        <button
          type="button"
          @click="activeFilter = 'completed'"
          :class="
            activeFilter === 'completed'
              ? 'bg-green-600 text-white ring-2 ring-green-300'
              : 'bg-green-100 text-green-800 hover:bg-green-600 hover:text-white'
          "
          class="rounded-lg px-3 py-2.5 transition sm:flex-1 sm:px-4"
        >
          Completed
        </button>
        <button
          type="button"
          @click="activeFilter = 'incompleted'"
          :class="
            activeFilter === 'incompleted'
              ? 'bg-slate-700 text-white ring-2 ring-slate-400'
              : 'bg-slate-200 text-slate-800 hover:bg-slate-700 hover:text-white'
          "
          class="rounded-lg px-3 py-2.5 transition sm:flex-1 sm:px-4"
        >
          Incomplete
        </button>
        <button
          type="button"
          @click="activeFilter = 'favorite'"
          :class="
            activeFilter === 'favorite'
              ? 'bg-yellow-500 text-white ring-2 ring-yellow-300'
              : 'bg-yellow-100 text-yellow-800 hover:bg-yellow-500 hover:text-white'
          "
          class="rounded-lg px-3 py-2.5 transition sm:flex-1 sm:px-4"
        >
          Favorites
        </button>
      </div>

      <!-- Task List -->
      <ul class="task-list mt-5 space-y-3">
        <li
          v-if="filteredTasks.length === 0"
          class="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center text-xs text-slate-500 sm:text-sm"
        >
          {{
            tasks.length === 0
              ? 'Your list is clear. Add a task to get started.'
              : 'No tasks found in this category.'
          }}
        </li>

        <li
          v-for="task in filteredTasks"
          :key="task.id"
          class="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-3.5 transition hover:border-slate-300 hover:shadow-sm sm:flex-row sm:items-center sm:p-4"
        >
          <!-- Baris Atas (HP) / Bagian Kiri (Desktop): Checkbox + Teks -->
          <div class="flex min-w-0 flex-1 items-start gap-3 sm:items-center">
            <input
              type="checkbox"
              v-model="task.completed"
              class="mt-0.5 size-5 shrink-0 cursor-pointer accent-blue-600 sm:mt-0"
              name="taskCompleted"
              :id="task.id"
            />
            <span
              class="min-w-0 flex-1 wrap-break-word text-sm font-medium text-slate-800 sm:text-base"
              :class="{ 'text-slate-400 line-through': task.completed }"
            >
              {{ task.text }}
            </span>
          </div>

          <!-- Baris Bawah (HP) / Bagian Kanan (Desktop): Tombol Favorite, Edit, Delete -->
          <div
            class="flex items-center justify-end gap-2 border-t border-slate-100 pt-2.5 sm:shrink-0 sm:border-t-0 sm:pt-0"
          >
            <button
              type="button"
              @click="task.favorite = !task.favorite"
              aria-label="Toggle favorite"
              class="fav-btn rounded-lg border border-yellow-200 bg-yellow-50 p-2 text-sm font-semibold transition hover:bg-yellow-100 focus:outline-none focus:ring-2 focus:ring-yellow-200"
            >
              <svg
                class="size-4 sm:size-5"
                :class="[task.favorite ? 'fill-yellow-400 text-yellow-400' : 'text-yellow-700']"
                aria-hidden="true"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  stroke-width="2"
                  d="M11.083 5.104c.35-.8 1.485-.8 1.834 0l1.752 4.022a1 1 0 0 0 .84.597l4.463.342c.9.069 1.255 1.2.556 1.771l-3.33 2.723a1 1 0 0 0-.337 1.016l1.03 4.119c.214.858-.71 1.552-1.474 1.106l-3.913-2.281a1 1 0 0 0-1.008 0L7.583 20.8c-.764.446-1.688-.248-1.474-1.106l1.03-4.119A1 1 0 0 0 6.8 14.56l-3.33-2.723c-.698-.571-.342-1.702.557-1.771l4.462-.342a1 1 0 0 0 .84-.597l1.753-4.022Z"
                />
              </svg>
            </button>
            <button
              type="button"
              class="edit-btn rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-200 sm:py-2 sm:text-sm"
              @click="handleEditTask(task.id)"
            >
              Edit
            </button>
            <button
              type="button"
              class="delete-btn rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 focus:outline-none focus:ring-2 focus:ring-rose-200 sm:py-2 sm:text-sm"
              @click="handleRemoveTask(task.id)"
            >
              Delete
            </button>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped></style>
