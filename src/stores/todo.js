import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useTodoStore = defineStore(
  'todo',
  () => {
    const tasks = ref([])

    function addTask(text) {
      if (text.trim() !== '') {
        tasks.value.push({
          id: Date.now(),
          text: text.trim(),
          completed: false,
          favorite: false,
        })
      }
    }

    function editTask(taskId, newText) {
      const taskTarget = tasks.value.find((task) => task.id === taskId)
      if (taskTarget && newText !== null && newText.trim() !== '') {
        taskTarget.text = newText.trim()
      }
    }

    function removeTask(taskId) {
      tasks.value = tasks.value.filter((task) => task.id !== taskId)
    }

    return { tasks, addTask, editTask, removeTask }
  },
  {
    persist: true, // Otomatis simpan & muat ulang dari localStorage
  },
)
