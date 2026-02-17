<script setup>
import { ROUTES } from '@/constants/routes';
import { useTicketsStore } from '@/stores/tickets';
import AppButton from '@/components/ui/AppButton.vue';

const store = useTicketsStore();

const handleReset = async () => {
  try {
    await store.resetTickets();
  } catch (error) {
    console.error(error);
  }
};
</script>

<template>
  <main class="home">
    <header>
      <h1 class="title">Witamy w Call Center CRM!</h1>
      <p class="desc">
        To jest prosta aplikacja do zarządzania zgłoszeniami klientów. Możesz przeglądać listę zgłoszeń, aktualizować ich statusy i priorytety, a także otrzymywać powiadomienia o zmianach.
      </p>      
      <p class="desc">
        Aby rozpocząć, przejdź do zakładki
        <router-link 
          :to="{ name: ROUTES.TICKETS_LIST.name }" 
          class="link">
          Zgłoszenia
        </router-link>.
      </p>
    </header>

    <section class="stats">
      <h2 class="stats__title">Statystyki:</h2>
      <div class="card card--highlight">
        <ul class="list">
          <li class="list__item">
            <span class="list__label">Łączna liczba zgłoszeń</span>
            <strong class="list__val list__val--lg">{{ store.ticketStats.total }}</strong>
          </li>
        </ul>
      </div>
      <div class="stats__grid">
        <div class="card">
          <h3 class="card__title">Podział według statusu</h3>
          <ul class="list">
            <li class="list__item">
              <span class="list__label">Nowe zgłoszenia</span>
              <strong class="list__val list__val--primary">{{ store.ticketStats.byStatus.new || 0 }}</strong>
            </li>
            <li class="list__item">
              <span class="list__label">W trakcie realizacji</span>
              <strong class="list__val list__val--warning">{{ store.ticketStats.byStatus.in_progress || 0 }}</strong>
            </li>
            <li class="list__item">
              <span class="list__label">Zamknięte zgłoszenia</span>
              <strong class="list__val list__val--success">{{ store.ticketStats.byStatus.closed || 0 }}</strong>
            </li>
          </ul>
        </div>

        <div class="card">
          <h3 class="card__title">Podział według priorytetu</h3>
          <ul class="list">
            <li class="list__item">
              <span class="list__label">Wysoki priorytet</span>
              <strong class="list__val list__val--danger">{{ store.ticketStats.byPriority.high || 0 }}</strong>
            </li>
            <li class="list__item">
              <span class="list__label">Średni priorytet</span>
              <strong class="list__val list__val--warning">{{ store.ticketStats.byPriority.medium || 0 }}</strong>
            </li>
            <li class="list__item">
              <span class="list__label">Niski priorytet</span>
              <strong class="list__val list__val--success">{{ store.ticketStats.byPriority.low || 0 }}</strong>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <footer class="actions">
      <p class="desc">
        A jeśli chcesz szybko zresetować bazę danych do stanu początkowego, możesz użyć przycisku poniżej:
      </p>
      <AppButton variant="primary" @click="handleReset">
        Resetuj bazę danych
      </AppButton>
    </footer>
  </main>
</template>

<style lang="scss" scoped>
@use "@/assets/styles/variables" as v;

.home {
  margin: 0 auto; 
  padding: var(--container-padding);
  max-width: var(--container-max-width);
}

.title {
  margin-bottom: var(--spacing-base); 
}

.desc {
  margin-bottom: var(--spacing-base);
  font-size: v.size("base");
  color: var(--color-text-main);
  line-height: 1.6;
}

.link {
  color: var(--color-primary);
  font-weight: v.weight("bold");
  text-decoration: none;
  
  &:hover { 
    text-decoration: underline; 
  }
}

.stats {
  margin: 2.5rem 0;

  &__title {
    font-size: v.size("lg");
    margin-bottom: 1rem;
    color: var(--color-text-main);
  }

  &__grid {
    display: grid;
    gap: 1.5rem;
    margin-top: 1.5rem;
    
    @media (min-width: 768px) {
      grid-template-columns: 1fr 1fr;
    }
  }
}

.card {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  box-shadow: var(--shadow-sm);

  &--highlight {
    background: var(--color-bg-app);
    border: 1px dashed #cbd5e1;
    padding: 1rem 1.5rem;
  }

  &__title {
    font-size: v.size("sm");
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: var(--color-text-muted);
    margin: 0 0 1rem 0;
  }
}

.list {
  list-style: none;
  padding: 0;
  margin: 0;

  &__item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.75rem 0;
    border-bottom: 1px solid #f1f5f9;

    &:last-child { 
      border-bottom: none; 
      padding-bottom: 0; 
    }
    
    &:first-child { 
      padding-top: 0; 
    }
  }

  &__label {
    font-size: v.size("sm");
    color: var(--color-text-main);
  }

  &__val {
    font-size: v.size("base");
    font-weight: v.weight("bold");
    
    &--lg { 
      font-size: v.size("xl"); 
      color: var(--color-primary); 
    }
    &--primary { 
      color: var(--color-primary); 
    }
    &--success { 
      color: var(--color-success); 
    }
    &--warning { 
      color: var(--color-warning); 
    }
    &--danger { 
      color: var(--color-danger); 
    }
  }
}

.actions {
  margin-top: 2rem;
}
</style>