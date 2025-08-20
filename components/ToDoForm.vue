<template>
  <form @submit.prevent="onSubmit" class="mb-4">
    <label for="new-todo-input" class="block text-gray-700 text-sm font-bold mb-2">
      What needs to be done?
    </label>
    <div class="flex">
      <input
        type="text"
        id="new-todo-input"
        name="new-todo"
        autocomplete="off"
        v-model.lazy.trim="label"
        class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
      />
      <button type="submit" class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded ml-2">
        Add
      </button>
    </div>
  </form>
</template>

<script>
import { useTodoStore } from '~/stores/todoStore';

export default {
  data() {
    return {
      label: ''
    };
  },
  methods: {
    onSubmit() {
      if (this.label) {
        const store = useTodoStore();
        store.addTodoItem(this.label);
        this.label = '';
      }
    }
  }
};
</script>