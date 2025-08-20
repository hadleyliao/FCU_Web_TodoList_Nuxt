<template>
  <div class="bg-white shadow-md rounded-lg p-6">
    <h1 class="text-2xl font-bold mb-4">Todo List</h1>
    <to-do-form></to-do-form>
    <h2 class="text-lg font-semibold my-4">{{ completedCount }} of {{ totalCount }} items completed</h2>
    <ul>
      <li v-for="todo in todos" :key="todo.id">
        <to-do-item
          :id="todo.id"
          :label="todo.label"
          :done="todo.done"
        ></to-do-item>
      </li>
    </ul>
  </div>
</template>

<script>
import { useTodoStore } from '~/stores/todoStore';
import { storeToRefs } from 'pinia';
import ToDoForm from '~/components/ToDoForm.vue';
import ToDoItem from '~/components/ToDoItem.vue';

export default {
  components: {
    ToDoForm,
    ToDoItem
  },
  setup() {
    const store = useTodoStore();
    const {
      todoItems: todos,
      completedCount,
      totalCount
    } = storeToRefs(store);

    return {
      todos,
      completedCount,
      totalCount
    };
  }
};
</script>