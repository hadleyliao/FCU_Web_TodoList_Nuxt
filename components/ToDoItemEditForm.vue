<template>
  <form @submit.prevent="onSubmit" class="flex items-center w-full">
    <div class="flex-grow">
      <label :for="id" class="sr-only">Edit {{ currentLabel }}</label>
      <input :id="id" type="text" autocomplete="off" v-model.lazy.trim="newLabel" class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" />
    </div>
    <div class="ml-2">
      <button type="button" @click="$emit('cancel-edit')" class="text-sm font-medium text-gray-600 hover:text-gray-800">Cancel</button>
      <button type="submit" class="ml-2 text-sm font-medium text-green-600 hover:text-green-800">Save</button>
    </div>
  </form>
</template>

<script>
import { useTodoStore } from '~/stores/todoStore';

export default {
  props: {
    todoId: { type: String, required: true },
    currentLabel: { type: String, required: true }
  },
  data() {
    return {
      newLabel: this.currentLabel
    };
  },
  methods: {
    onSubmit() {
      if (this.newLabel && this.newLabel !== this.currentLabel) {
        const store = useTodoStore();
        store.editTodoItem(this.todoId, this.newLabel);
      }
      this.$emit('edit-finished');
    }
  }
};
</script>