<script setup>
import { ref, watch, onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { useRouter } from 'vue-router';
import { useTicketsStore } from '@/stores/tickets';
import { useDebounce } from '@/composables/useDebounce';
import { statusLabels, priorityLabels } from '@/utils/formatters';
import { ROUTES } from '@/constants/routes';
import StatusBadge from '@/components/tickets/StatusBadge.vue';
import PriorityBadge from '@/components/tickets/PriorityBadge.vue';
import AppSelect from '@/components/ui/AppSelect.vue';
import AppButton from '@/components/ui/AppButton.vue';

const store = useTicketsStore();
const router = useRouter();

const { toggleSort } = store;
const {
  loading,
  processedTickets,
  filterStatus,
  filterPriority,
  sortKey,
  sortOrder,
  searchQuery
} = storeToRefs(store);

const localSearchQuery = ref(searchQuery.value);
const updateSearchInStore = useDebounce((newValue) => {
  store.searchQuery = newValue;
}, 300); 

watch(localSearchQuery, (newValue) => {
  updateSearchInStore(newValue);
});

const navigateToDetail = (id) => {
  router.push({ name: ROUTES.TICKET_DETAIL.name, params: { id } });
};

onMounted(() => {
  store.fetchTickets();
});
</script>

<template>
  <section class="list-view">
    <header class="header">
      <h1 class="header__title">Lista zgłoszeń</h1>
      <p class="header__subtitle">
        Znaleziono zgłoszeń: <span v-if="!loading">{{ processedTickets.length }}</span>
      </p>
    </header>

    <nav class="toolbar">
      <div class="toolbar__search-wrapper">
      <label for="search" class="toolbar__search-label">Wyszukiwanie</label>
      <input 
        id="search"
        v-model="localSearchQuery" 
        type="search" 
        placeholder="Szukaj po tytule, kliencie lub ID..." 
        class="toolbar__search-input"
        :disabled="loading"
      >
      </div>
      <div class="toolbar__filters">
        <AppSelect id="status-filter" 
        label="Status" v-model="filterStatus" 
        :options="statusLabels" :disabled="loading" />
        <AppSelect id="priority-filter" label="Priorytet" 
        v-model="filterPriority" :options="priorityLabels" 
        :disabled="loading" />
      </div>
    </nav>

    <section class="content">
      <table class="table">
        <thead class="table__head">
          <tr>
            <th @click="toggleSort('id')" class="table__th">
              ID <span v-show="sortKey === 'id'">{{ sortOrder === 'asc' ? '↑' : '↓' }}</span>
            </th>
            <th @click="toggleSort('customerName')" class="table__th">
              Klient <span v-show="sortKey === 'customerName'">{{ sortOrder === 'asc' ? '↑' : '↓' }}</span>
            </th>
            <th @click="toggleSort('subject')" class="table__th">
              Temat <span v-show="sortKey === 'subject'">{{ sortOrder === 'asc' ? '↑' : '↓' }}</span>
            </th>
            <th @click="toggleSort('status')" class="table__th table__th--center">
              Status <span v-show="sortKey === 'status'">{{ sortOrder === 'asc' ? '↑' : '↓' }}</span>
            </th>
            <th @click="toggleSort('priority')" class="table__th table__th--center">
              Priorytet <span v-show="sortKey === 'priority'">{{ sortOrder === 'asc' ? '↑' : '↓' }}</span>
            </th>
          </tr>
        </thead>
        
        <tbody class="table__body">
          <template v-if="loading">
            <tr v-for="i in 5" :key="'skel-' + i" class="table__row">
              <td class="table__cell">
                <div class="skeleton"></div>
              </td>
            </tr>
          </template>

          <template v-else>
            <tr v-for="ticket in processedTickets" 
              :key="ticket.id" 
              @click="navigateToDetail(ticket.id)" 
              class="table__row">
              <td class="table__cell" data-label="ID">
                #{{ ticket.id }}
              </td>
              <td class="table__cell" data-label="client">
                <strong>{{ ticket.customerName }}</strong>
              </td>
              <td class="table__cell" data-label="title">
                {{ ticket.subject }}
              </td>
              <td class="table__cell table__cell--center" data-label="status">
                <StatusBadge :status="ticket.status" size="sm" />
              </td>
              <td class="table__cell table__cell--center" data-label="priority">
                <PriorityBadge :priority="ticket.priority" size="sm" />
              </td>
            </tr>
          </template>
        </tbody>
      </table>

      <div v-if="!loading && processedTickets.length === 0" class="empty">
        <p>Nie znaleziono zgłoszeń.</p>
        <AppButton 
          v-if="localSearchQuery" 
          @click="localSearchQuery = ''" 
          variant="link"
        >
          Wyczyść wyszukiwanie
        </AppButton>
      </div>
    </section>

  </section>
</template>

<style lang="scss" scoped>
@use "@/assets/styles/variables" as v;

.list-view { 
  margin: 0 auto; 
  padding: var(--container-padding);
  max-width: var(--container-max-width);
}

.header { 
  margin-bottom: 1.5rem; 

  &__title { 
    font-size: 1.75rem; 
    margin: 0 0 0.25rem 0; 
    font-weight: bold; 
  }

  &__subtitle { 
    color: #64748b; 
    font-size: 0.9rem; 
    margin: 0; 
  }
}

.toolbar {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background: white;
  padding: 1rem;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  margin-bottom: 2rem;
  
  @media (min-width: 768px) {
    flex-direction: row;
    align-items: center;
  }

  &__search-wrapper {
    flex: 1;
    width: auto;
    min-width: 160px;
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    width: 100%;
  }

  &__search-label {
    font-size: 0.75rem;
    font-weight: v.weight("bold");
    text-transform: uppercase;
    color: var(--color-text-muted);
  }
 
  &__search-input {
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

  &__filters {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    
    @media (min-width: 768px) {
      flex-direction: row; 
    }
  }
}

.table { 
  width: 100%; 
  border-collapse: collapse; 

  @media (min-width: 768px) {
    background: white; 
    border-radius: 12px; 
    box-shadow: 0 1px 3px rgba(0,0,0,0.1); 
    overflow: hidden;
  }

  &__head { 
    display: none; 

    @media (min-width: 768px) {
      display: table-header-group;
    }
  }

  &__th {
    @media (min-width: 768px) {
      padding: 1rem; 
      text-align: left; 
      background: #f8fafc; 
      border-bottom: 2px solid #e2e8f0; 
      cursor: pointer; 
      color: #64748b; 
      font-size: 0.85rem; 
      text-transform: uppercase;

      &:hover { 
        color: #3498db; 
      }
    }

    &--center {
      @media (min-width: 768px) {
        text-align: center; 
      }
    }
  }

  &__body { 
    display: flex; 
    flex-direction: column; 
    gap: 1rem; 

    @media (min-width: 768px) {
      display: table-row-group;
    }
  }

  &__row {
    display: block;
    background: white;
    padding: 1rem;
    border-radius: 12px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    cursor: pointer;

    @media (min-width: 768px) {
      display: table-row; 
      box-shadow: none; 
      border-radius: 0; 
      transition: background 0.2s;

      &:hover { 
        background: #f8fafc; 
      }
    }
  }

  &__cell {
    display: flex;
    justify-content: space-between;
    padding: 0.5rem 0;
    border-bottom: 1px solid #f1f5f9;
    align-items: center;
    
    &:last-child { 
      border-bottom: none; 
    }

    &::before { 
      content: attr(data-label); 
      font-size: 0.75rem; 
      color: #64748b; 
      font-weight: bold; 
      text-transform: uppercase; 
    }

    &[data-label="Temat"] { 
      flex-direction: column; 
      align-items: flex-start; 
      gap: 0.25rem; 
    }

    @media (min-width: 768px) {
      display: table-cell; 
      padding: 1rem; 
      border-bottom: 1px solid #f1f5f9;

      &::before { 
        display: none;
      }
    }

    &--center {
      @media (min-width: 768px) {
        text-align: center;
      }
    }
  }
}

.empty { 
  text-align: center; 
  padding: 3rem; 
  color: #64748b; 
}

.skeleton { 
  height: 12px; 
  width: 80%; 
  background: #e2e8f0; 
  border-radius: 4px; 
  animation: pulse 1.5s infinite; 
}

@keyframes pulse { 
  0%, 100% { opacity: 1; } 
  50% { opacity: 0.5; } 
}
</style>