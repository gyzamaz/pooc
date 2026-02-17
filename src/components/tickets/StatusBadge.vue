<script setup>
import { statusLabels } from '@/utils/formatters';
import AppBadge from '@/components/ui/AppBadge.vue';

defineProps({
  status: {
    type: String,
    required: true
  },
  size: {
    type: String,
    default: 'md'
  } 
});
</script>

<template>
  <AppBadge 
    :variant="status" 
    :size="size">
    {{ statusLabels[status] || status }}
  </AppBadge>
</template>