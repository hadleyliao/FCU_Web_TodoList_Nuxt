<template>
  <div class="bg-white shadow-md rounded-lg p-6">
    <h1 class="text-2xl font-bold mb-4">Finished Todos</h1>
    <ul>
      <li v-for="todo in finishedTodos" :key="todo.id">
        <to-do-item
          :id="todo.id"
          :label="todo.label"
          :done="todo.done"
        ></to-do-item>
      </li>
    </ul>
    <p v-if="finishedTodos.length === 0" class="text-gray-500">No finished todos yet.</p>
  </div>
</template>

<script>
import { useTodoStore } from '~/stores/todoStore';
import { storeToRefs } from 'pinia';
import ToDoItem from '~/components/ToDoItem.vue';

export default {
  components: {
    ToDoItem
  },
  setup() {
    const store = useTodoStore();
    const { finishedTodos } = storeToRefs(store);

    return {
      finishedTodos
    };
  }
};
</script>