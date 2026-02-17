import { defineStore } from 'pinia';

export const useNotificationStore = defineStore('notifications', {
  state: () => ({
    message: null,
    type: 'success'
  }),
  actions: {
    notify(message, type = 'success') {
      this.message = message;
      this.type = type;
      setTimeout(() => {
        this.message = null;
      }, 3000);
    }
  }
});