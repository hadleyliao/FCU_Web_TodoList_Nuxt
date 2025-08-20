<template>
  <div class="bg-white shadow-md rounded-lg p-6">
    <div v-if="todo">
      <h1 class="text-2xl font-bold mb-4">Todo Details</h1>
      <div class="space-y-2">
        <p><strong>ID:</strong> {{ todo.id }}</p>
        <p><strong>Label:</strong> {{ todo.label }}</p>
        <p><strong>Done:</strong> <span :class="todo.done ? 'text-green-500' : 'text-red-500'">{{ todo.done ? 'Completed' : 'Not Completed' }}</span></p>
        <p><strong>Created At:</strong> {{ new Date(todo.createdAt).toLocaleString() }}</p>
      </div>
      <div class="mt-4">
        <h2 class="text-xl font-semibold mb-2">Edit Todo</h2>
        <to-do-item-edit-form
          :todo-id="todo.id"
          :current-label="todo.label"
          @edit-finished="onEditFinished"
          @cancel-edit="onEditCancel"
        ></to-do-item-edit-form>
      </div>
      <div class="mt-4">
        <button @click="deleteTodoAndRedirect" class="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">
          Delete
        </button>
      </div>
    </div>
    <div v-else>
      <p class="text-red-500">Todo not found.</p>
    </div>
  </div>
</template>

<script>
import { useTodoStore } from '~/stores/todoStore';
import { storeToRefs } from 'pinia';
import ToDoItemEditForm from '~/components/ToDoItemEditForm.vue';

export default {
  components: {
    ToDoItemEditForm
  },
  setup() {
    const route = useRoute();
    const router = useRouter();
    const store = useTodoStore();
    const { getTodoById } = storeToRefs(store);
    const todo = getTodoById.value(route.params.id);

    const deleteTodoAndRedirect = () => {
      store.deleteTodoItem(route.params.id);
      router.push('/todos');
    };

    const onEditFinished = () => {
      // The store is already updated, we can just stay on the page
      // or redirect. For now, let's stay.
      // We might want to show a success message.
    };

    const onEditCancel = () => {
      // Nothing to do, the form is handled by the component
    };

    return {
      todo,
      deleteTodoAndRedirect,
      onEditFinished,
      onEditCancel
    };
  }
};
</script>