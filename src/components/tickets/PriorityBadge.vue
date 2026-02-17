
<script setup>
import { computed } from 'vue';
import { priorityLabels } from '@/utils/formatters'; 
import AppBadge from '@/components/ui/AppBadge.vue';
import IconChevron from '@/components/icons/IconChevron.vue';

const props = defineProps({
  priority: {
    type: String,
    required: true
  },
  size: {
    type: String,
    default: 'md'
  }
});

const chevronCount = computed(() => {
  if (props.priority === 'high') return 3;
  if (props.priority === 'medium') return 2;
  return 1;
});
</script>

<template>
  <AppBadge 
    :variant="priority" 
    :size="size">
    <template #icon>
      <span class="priority-badge__icons">
        <IconChevron v-for="n in chevronCount" :key="n" />
      </span>
    </template>
    {{ priorityLabels[priority] || priority }}
  </AppBadge>
</template>

<style lang="scss" scoped>
.priority-badge {
  &__icons {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    
    :deep(svg) {
      margin-top: -6px; 
      
      &:first-of-type {
        margin-top: 0;
      }
    }
  }
}
</style>