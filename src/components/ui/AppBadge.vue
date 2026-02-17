<script setup>
import { computed } from 'vue';

const props = defineProps({
  variant: {
    type: String,
    default: 'default'
  }, 
  size: {
    type: String,
    default: 'md'
  }          
});

const badgeClasses = computed(() => [
  'badge',
  `badge--${props.variant}`,
  `badge--size-${props.size}`
]);
</script>

<template>
  <span :class="badgeClasses">
    <slot name="icon"></slot>
    
    <span class="badge__text">
      <slot></slot>
    </span>
  </span>
</template>

<style lang="scss" scoped>
@use "@/assets/styles/variables" as v;

.badge {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem; 
  font-weight: v.weight("bold");
  text-transform: uppercase;
  letter-spacing: 0.5px; 
  border-radius: 6px;
  line-height: 1;

 &--size-sm { 
    padding: 4px 8px;
    font-size: 0.65rem; 
  }
  
  &--size-lg { 
    padding: 6px 14px; 
    font-size: v.size("sm"); 
    border-radius: 6px; 
  }

  &--new { background-color: var(--color-primary); color: white; }
  &--in_progress { background-color: var(--color-warning); color: white; }
  &--closed { background-color: var(--color-success); color: white; }

  &--high { color: var(--color-danger); border: 1px solid rgba(231, 76, 60, 0.5); }
  &--medium { color: var(--color-warning); border: 1px solid rgba(243, 156, 18, 0.5); }
  &--low { color: var(--color-success); border: 1px solid rgba(39, 174, 96, 0.5); }
}
</style>