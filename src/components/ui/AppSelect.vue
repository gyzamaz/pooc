<script setup>
defineProps({
  modelValue: {
    type: [String, Number],
    required: true
  },
  options: {
    type: Object,
    required: true
  },
  label: {
    type: String,
    required: true
  },
  id: {
    type: String,
    required: true
  },
  disabled: {
    type: Boolean,
    default: false
  },
  allOptionLabel: {
    type: String,
    default: 'Wszystkie'
  }
});

defineEmits(['update:modelValue']);
</script>

<template>
  <div class="app-select__wrapper">
    <label 
      :for="id" 
      class="app-select__label">
      {{ label }}
    </label>
    
    <select
      :id="id"
      :value="modelValue"
      @change="$emit('update:modelValue', $event.target.value)"
      :disabled="disabled"
      class="app-select"
    >
      <option value="all">{{ allOptionLabel }}</option>
      <option v-for="(lbl, key) in options" :key="key" :value="key">
        {{ lbl }}
      </option>
    </select>
  </div>
</template>

<style lang="scss" scoped>
@use "@/assets/styles/variables" as v;

.app-select {
  width: 100%;
  padding: 0.65rem 1rem;
  border-radius: 8px;
  border: 1px solid #ddd;
  background-color: #fff;
  color: var(--color-text-main);
  font-size: v.size("sm");
  font-family: inherit;
  cursor: pointer;
  transition: border-color 0.2s, box-shadow 0.2s;

  &__wrapper {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    width: 100%; 

    @media (min-width: 768px) {
      width: auto;
      min-width: 160px; 
    }
  }

  &__label {
    font-size: v.size("xs");
    font-weight: v.weight("bold");
    text-transform: uppercase;
    color: var(--color-text-muted);
  }
  
  &:focus {
    outline: none;
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.2);
  }

  &:disabled {
    background-color: #f8fafc;
    color: #94a3b8;
    cursor: not-allowed;
  }
}
</style>