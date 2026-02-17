<script setup>
import { useRoute } from 'vue-router';
import { useTicketsStore } from '@/stores/tickets';
import { ROUTES } from '@/constants/routes';
import AppButton from '@/components/ui/AppButton.vue';

const route = useRoute();
const store = useTicketsStore();
</script>

<template>
  <div class="layout">
    <teleport to="body">
      <AppNotification />
    </teleport>
    
    <header class="header">
      <div class="header__inner">
        <router-link :to="{ name: ROUTES.HOME.name }" class="logo">
          Call Center
        </router-link>
    
        <nav class="nav" aria-label="Nawigacja główna">
          <AppButton 
            :variant="route.name === ROUTES.HOME.name ? 'primary' : 'outline-light'" 
            @click="$router.push({ name: ROUTES.HOME.name })"
          >
            Strona główna
          </AppButton>
          
          <AppButton 
            :variant="store.isTicketsActive(route.name) ? 'primary' : 'outline-light'" 
            @click="$router.push({ name: ROUTES.TICKETS_LIST.name })"
          >
            Zgłoszenia
          </AppButton>
        </nav>
      </div>
    </header>
    
    <main class="main">
      <router-view />
    </main>
  </div>
</template>

<style lang="scss" scoped>
@use "@/assets/styles/variables" as v;

.layout {
  background-color: var(--color-bg-app);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main {
  flex: 1;
}

.header {
  background-color: #2c3e50;
  color: white;
  box-shadow: var(--shadow-sm);

  &__inner {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    padding: var(--container-padding);
    max-width: var(--container-max-width);
    margin: 0 auto; 
  }
}

.logo {
  font-size: v.size("base");
  font-weight: v.weight("bold");
  letter-spacing: 0.5px;
  color: white; 
  text-decoration: none; 
  transition: opacity 0.2s ease; 

  &:hover {
    opacity: 0.8; 
  }
  
  &:focus-visible {
    outline: 2px solid rgba(255, 255, 255, 0.5);
    outline-offset: 4px;
    border-radius: 4px;
  }
}

.nav {
  display: flex;
  gap: 0.5rem;

  &__btn--active {
    border: white 1px solid;
    pointer-events: none;
  }
}
</style>