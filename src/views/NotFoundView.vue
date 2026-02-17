<script setup>
import { useRouter } from 'vue-router';
import { ROUTES } from '@/constants/routes';
import AppButton from '@/components/ui/AppButton.vue';

const router = useRouter();

const goHome = () => {
  router.push({ name: ROUTES.HOME.name });
};
</script>

<template>
  <main class="not-found">
    <div class="not-found__content">
      <h1 class="not-found__code">404</h1>
      <h2 class="not-found__title">Nie znaleziono strony</h2>
      <p class="not-found__desc">
        Wygląda na to, że zgłoszenie o podanym ID nie istnieje lub wpisany adres URL jest niepoprawny.
      </p>
      
      <AppButton variant="primary" @click="goHome">
        Wróć na stronę główną
      </AppButton>
    </div>
  </main>
</template>

<style lang="scss" scoped>
@use "@/assets/styles/variables" as v;

.not-found {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  text-align: center;
  margin: 0 auto; 
  padding: var(--container-padding);
  max-width: var(--container-max-width);

  &__content {
    max-width: 450px;
    width: 100%;
  }

  &__code {
    font-size: 6rem;
    font-weight: 900;
    color: var(--color-primary);
    margin: 0;
    line-height: 1;
    opacity: 0.2;
  }

  &__title {
    font-size: v.size("xl");
    color: var(--color-text-main);
    margin: 1rem 0;
  }

  &__desc {
    color: var(--color-text-muted);
    margin-bottom: 2rem;
    line-height: 1.6;
  }
}
</style>