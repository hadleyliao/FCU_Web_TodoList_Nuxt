import { defineStore } from 'pinia'
import { nanoid } from 'nanoid'

export const useTodoStore = defineStore('todo', {
  state: () => ({
    todoItems: [
      { id: 'todo-' + nanoid(), label: 'Learn Vue.js', done: true, createdAt: new Date() },
      { id: 'todo-' + nanoid(), label: 'Learn Nuxt.js', done: false, createdAt: new Date() },
      { id: 'todo-' + nanoid(), label: 'Build a project', done: false, createdAt: new Date() },
      { id: 'todo-' + nanoid(), label: 'Deploy the project', done: false, createdAt: new Date() }
    ]
  }),
  getters: {
    completedCount: (state) => state.todoItems.filter(item => item.done).length,
    totalCount: (state) => state.todoItems.length,
    finishedTodos: (state) => state.todoItems.filter(item => item.done),
    getTodoById: (state) => (id) => state.todoItems.find(item => item.id === id)
  },
  actions: {
    addTodoItem(label) {
      if (label.trim() === '') return
      this.todoItems.push({
        id: 'todo-' + nanoid(),
        label,
        done: false,
        createdAt: new Date()
      })
    },
    updateTodoStatus(id, done) {
      const todo = this.getTodoById(id)
      if (todo) {
        todo.done = done
      }
    },
    editTodoItem(id, newLabel) {
      const todo = this.getTodoById(id)
      if (todo) {
        todo.label = newLabel
      }
    },
    deleteTodoItem(id) {
      this.todoItems = this.todoItems.filter(item => item.id !== id)
    }
  }
})
