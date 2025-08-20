<template>
  <div class="bg-white shadow-md rounded-lg p-4 mb-2">
    <to-do-item-edit-form
      v-if="isEditing"
      :todo-id="id"
      :current-label="label"
      @edit-finished="isEditing = false"
      @cancel-edit="isEditing = false"
    ></to-do-item-edit-form>
    <div v-else class="flex items-center">
      <input
        type="checkbox"
        :id="id"
        :checked="done"
        @change="onCheckboxChange"
        class="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
      />
      <label :for="id" :class="['ml-2 block text-gray-900', { 'line-through': done }]">{{ label }}</label>
      <div class="ml-auto">
        <button type="button" @click="isEditing = true" ref="editButton" class="text-sm font-medium text-blue-600 hover:text-blue-800">
          Edit
        </button>
        <button type="button" @click="deleteTodo" class="ml-2 text-sm font-medium text-red-600 hover:text-red-800">
          Delete
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { useTodoStore } from '~/stores/todoStore';
import ToDoItemEditForm from './ToDoItemEditForm.vue';

export default {
  components: {
    ToDoItemEditForm
  },
  props: {
    label: { type: String, required: true },
    done: { type: Boolean, default: false },
    id: { type: String, required: true }
  },
  data() {
    return {
      isEditing: false
    };
  },
  methods: {
    onCheckboxChange(event) {
      const store = useTodoStore();
      store.updateTodoStatus(this.id, event.target.checked);
    },
    deleteTodo() {
      const store = useTodoStore();
      store.deleteTodoItem(this.id);
    }
  },
  watch: {
    isEditing(isEditing) {
      if (!isEditing) {
        this.$nextTick(() => {
          this.$refs.editButton.focus();
        });
      }
    }
  }
};
</script>