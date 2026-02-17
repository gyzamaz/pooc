<script setup>
import { useNotificationStore } from '@/stores/notifications';

const notifications = useNotificationStore();
</script>

<template>
  <transition name="notification-fade">
    <div 
      v-if="notifications.message" 
      :class="['toast', `toast--${notifications.type}`]"
      role="status"
    >
      <div class="toast__container">
        <div class="toast__icon">
          <svg v-if="notifications.type === 'success'" width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" /></svg>
          <svg v-else width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" /></svg>
        </div>
        <p class="toast__message">
          {{ notifications.message }}
        </p>
      </div>
      <div class="toast__progress-bar"></div>
    </div>
  </transition>
</template>

<style lang="scss" scoped>
@use "@/assets/styles/variables" as v;

.toast {
  --toast-theme: #000; 

  position: fixed;
  bottom: 2rem;
  right: 2rem;
  z-index: 100;
  min-width: 320px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  overflow: hidden;
  border-left: 4px solid var(--toast-theme);

  &--success { 
    --toast-theme: var(--color-success); 
  }
  
  &--error { 
    --toast-theme: var(--color-danger); 
  }

  &__container {
    display: flex;
    align-items: center;
    padding: 1rem 1.25rem;
    gap: 0.75rem;
  }

  &__icon { 
    flex-shrink: 0; 
    color: var(--toast-theme); 
  }

  &__message {
    margin: 0;
    font-size: v.size("sm");
    font-weight: v.weight("medium");
    color: var(--color-text-main);
  }

  &__progress-bar {
    height: 3px;
    width: 100%;
    background: #f1f5f9;

    &::after {
      content: '';
      display: block;
      height: 100%;
      background: var(--toast-theme);
      animation: toast-timeout 3s linear forwards;
    }
  }
}

@keyframes toast-timeout {
  from { width: 100%; }
  to { width: 0%; }
}

.notification-fade-enter-active, .notification-fade-leave-active {
  transition: transform 0.3s ease, opacity 0.3s ease;
}
.notification-fade-enter-from { transform: translateY(100px); opacity: 0; }
.notification-fade-leave-to { opacity: 0; }
</style>