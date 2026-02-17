<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useTicketsStore } from '@/stores/tickets';
import { statusLabels, formatDate } from '@/utils/formatters';
import IconArrowLeft from '@/components/icons/IconArrowLeft.vue';
import AppButton from '@/components/ui/AppButton.vue';
import AppSelect from '@/components/ui/AppSelect.vue';
import StatusBadge from '@/components/tickets/StatusBadge.vue';
import PriorityBadge from '@/components/tickets/PriorityBadge.vue';
import { ROUTES } from '@/constants/routes';

const route = useRoute();
const router = useRouter();
const store = useTicketsStore();

const isUpdating = ref(false);
const pendingStatus = ref('');
const ticket = computed(() => store.getTicketById(route.params.id));

const hasUnsavedChanges = computed(() => {
  return ticket.value 
    && pendingStatus.value !== '' 
    && pendingStatus.value !== 'all' 
    && pendingStatus.value !== ticket.value.status;
});

const availableStatuses = computed(() => {
  const filteredLabels = { ...statusLabels };
  delete filteredLabels.all;                
  return filteredLabels;                    
});

const navigateToList = () => {
  router.push({ name: ROUTES.TICKETS_LIST.name });
};

onMounted(async () => {
  await store.fetchTickets();
  
  if (ticket.value) {
    pendingStatus.value = ticket.value.status;
  } else {
    router.push({ name: 'NotFound' });
  }
});

const handleSave = async () => {
  isUpdating.value = true;
  try {
    await store.updateTicketStatus(ticket.value.id, pendingStatus.value); 
  } catch (error) {
    console.error(error); 
  } finally {
    isUpdating.value = false;
  }
};
</script>

<template>
  <section class="detail-view">
    <nav class="detail-view__nav" aria-label="Powrót">
      <AppButton 
        variant="ghost" 
        @click="navigateToList">
        <template #icon-left>
          <IconArrowLeft />
        </template>
        Wróć do listy zgłoszeń
      </AppButton>
    </nav>

    <article v-if="ticket" class="card">
      <header class="card__header">
        <div class="card__title-meta">
          <h1 class="card__id">
            Zgłoszenie #<data :value="ticket.id">{{ ticket.id }}</data>
          </h1>
          <time :datetime="ticket.createdAt" class="card__date">
            Otrzymano: {{ formatDate(ticket.createdAt) }}
          </time>
        </div>       
      </header>

      <div class="card__grid">
        <section class="card__content">
          <div class="card__group">
            <h2 class="card__label">Temat zgłoszenia</h2>
            <p class="card__subject">{{ ticket.subject }}</p>
          </div>
          <div class="card__group">
            <h2 class="card__label">Szczegółowy opis problemu</h2>
            <div class="card__desc">
              {{ ticket.description }}
            </div>
          </div>
        </section>

        <aside class="card__sidebar">
          <section class="sidebar-block">
            <h3 class="sidebar-block__title">Dane klienta</h3>
            <div class="customer">
              <div class="customer__avatar" aria-hidden="true">
                {{ ticket.customerName.charAt(0) }}
              </div>
              <div class="customer__details">
                <strong class="customer__name">{{ ticket.customerName }}</strong>
              </div>
            </div>
          </section>

          <section class="sidebar-block">
            <h3 class="sidebar-block__title">Parametry zgłoszenia</h3>
            <dl class="meta-list">
              <div class="meta-list__row">
                <dt class="meta-list__term">Status</dt>
                <dd class="meta-list__val"><StatusBadge :status="ticket.status" size="lg" /></dd>
              </div>
              <div class="meta-list__row">
                <dt class="meta-list__term">Priorytet</dt>
                <dd class="meta-list__val"><PriorityBadge :priority="ticket.priority" size="lg" /></dd>
              </div>
            </dl>
          </section>

          <section class="sidebar-block sidebar-block--last">
            <h3 class="sidebar-block__title">Zarządzanie statusem</h3>            
            <form @submit.prevent="handleSave" class="form">  
              <div class="form__field">
                <AppSelect 
                  id="status-update" 
                  label="Nowy status" 
                  v-model="pendingStatus" 
                  :options="availableStatuses"
                />
              </div>
              <div class="form__actions">
                <transition name="fade">
                  <p v-if="hasUnsavedChanges" class="form__warning" role="alert">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                    Niezapisane zmiany
                  </p>
                </transition>
                <AppButton 
                  type="submit" 
                  variant="primary" 
                  :loading="isUpdating" 
                  :disabled="!hasUnsavedChanges"
                  style="width: 100%;" 
                >
                  {{ isUpdating ? 'Aktualizacja...' : 'Zaktualizuj zgłoszenie' }}
                </AppButton>
              </div>
            </form>
          </section>
        </aside>
      </div>
    </article>
  </section>
</template>

<style lang="scss" scoped>
@use "@/assets/styles/variables" as v;

.detail-view {
  margin: 0 auto; 
  padding: var(--container-padding);
  max-width: var(--container-max-width);

  &__nav { 
    margin-bottom: var(--spacing-base);
  }
}

.card {
  background: white;
  border-radius: 16px;
  box-shadow: var(--shadow-lg);
  overflow: hidden;

  &__header {
    padding: var(--spacing-block) var(--spacing-inline);
    background: #fcfcfc;
    border-bottom: 1px solid #eee;
  }

  &__id {
    font-size: v.size("xl"); 
    font-weight: v.weight("bold");
    margin: 0 0 0.25rem 0; 
    line-height: 1.2;
    color: var(--color-text-main);
  }

  &__date {
    font-size: v.size("sm");
    color: var(--color-text-muted);
  }

  &__grid {
    display: grid;
    grid-template-columns: 1fr; 
    
    @media (min-width: 850px) { 
      grid-template-columns: 1fr 320px; 
    }
  }

  &__content {
    padding: var(--spacing-block) var(--spacing-inline);   
    
    @media (min-width: 850px) {
      border-right: 1px solid #eee; 
    }
  }

  &__sidebar {
    padding: 2.5rem 2rem;
    background: #f8fafc; 
  }

  &__group {
    margin-bottom: var(--spacing-base); 
    &:last-child { margin-bottom: 0; }
  }

  &__label { 
    font-size: v.size("xs"); 
    color: var(--color-text-muted); 
    text-transform: uppercase; 
    margin-bottom: 1rem; 
  }

  &__subject { 
    font-size: v.size("lg"); 
    font-weight: v.weight("semibold"); 
  }
}

.sidebar-block {
  margin-bottom: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid #e2e8f0;

  &--last {
    border-bottom: none;
    margin-bottom: 0;
    padding-bottom: 0;
  }

  &__title {
    font-size: 0.75rem; 
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #64748b; 
    font-weight: v.weight("bold");
    margin: 0 0 1.25rem 0;
  }
}

.customer {
  display: flex;
  align-items: center;
  gap: 1rem;

  &__avatar {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: var(--color-primary);
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: v.weight("bold");
    font-size: 1.125rem;
    text-transform: uppercase;
  }

  &__details { 
    display: flex; 
    flex-direction: column; 
    gap: 0.2rem; 
  }
  
  &__name { 
    font-size: 0.95rem; 
    color: var(--color-text-main); 
  }
}

.meta-list {
  margin: 0;
  
  &__row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.5rem 0;
  }

  &__term { font-size: 0.875rem; color: var(--color-text-main); font-weight: 500; }
  &__val { margin: 0; }
}

.form {
  &__actions {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    margin-top: 1.5rem;
  }

  &__warning {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--color-warning); 
    font-size: v.size("xs");
    font-weight: v.weight("bold");
    margin: 0;
    padding: 0.5rem;
    background-color: #fffbeb; 
    border-radius: 4px;
  }
}

/* ANIMACJA (Prosta przezroczystość) */
.fade-enter-active,
.fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from,
.fade-leave-to { opacity: 0; }
</style>