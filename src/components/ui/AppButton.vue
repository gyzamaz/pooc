<script setup>
import { computed } from 'vue';

const props = defineProps({
  variant: { 
    type: String, 
    default: 'primary' 
  },
  size: { 
    type: String, 
    default: 'base' 
  },
  weight: { 
    type: String, 
    default: 'semibold' 
  },
  type: { 
    type: String, 
    default: 'button' 
  },
  disabled: { 
    type: Boolean, 
    default: false 
  },
  loading: { 
    type: Boolean, 
    default: false 
  },
});

const buttonClasses = computed(() => [
  'btn',
  `btn--${props.variant}`,
  `btn--${props.size}`,
  `btn--${props.weight}`,
  { 'btn--loading': props.loading }
]);
</script>

<template>
  <button 
    :type="type" 
    :class="buttonClasses" 
    :disabled="disabled || loading"
  >
    <span class="btn__content">
      <span v-if="$slots['icon-left']" class="btn__icon-wrapper">
        <slot name="icon-left"></slot>
      </span>
      
      <span class="btn__text">
        <slot></slot>
      </span>
    </span>
  </button>
</template>

<style lang="scss" scoped>
@use "@/assets/styles/variables" as v;

.btn {
  gap: 0.5rem;
  padding: 0.75rem 1.25rem;
  font-size: size("sm");
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid transparent;
  text-decoration: none;  
  display: inline-flex;
  justify-content: center;
  align-items: center;
  border-radius: 8px;
  font-weight: v.weight("semibold");
  transition: all 0.2s ease;
  cursor: pointer;

  &__content {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  &__icon-wrapper {
    display: flex;
  }

  &--primary { 
    background-color: var(--color-primary); 
    color: white; 
    border: 1px solid var(--color-primary);
    
    &:hover:not(:disabled) {
      filter: brightness(0.9);
    }
  }

  &--ghost { 
    background: transparent; 
    border: 1px solid #cbd5e1;
    color: var(--color-text-main);

    &:hover:not(:disabled) {
      background: #f1f5f9;
    }
  }

  &--outline-light {
    background-color: transparent;
    color: white;
    border: 1px solid rgba(255, 255, 255, 0.4);
    font-size: v.size("xs");
    
    &:hover:not(:disabled) {
      background-color: rgba(255, 255, 255, 0.1);
      border-color: white;
      transform: translateY(-1px);
    }
    
    &:active:not(:disabled) {
      transform: translateY(0);
    }
  }

  &--link {
    background-color: transparent;
    color: var(--color-primary);
    border-color: transparent;
    text-decoration: underline;
    padding: 0; 

    &:hover:not(:disabled) {
      filter: brightness(0.8);
    }
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }

  &--loading { 
    opacity: 0.7; 
    cursor: wait; 
  }

  &--base {
    font-size: v.size("base");
  }

  &--semibold {
    font-weight: v.weight("semibold");
  }
}
</style>