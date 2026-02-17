import { useNotificationStore } from '@/stores/notifications';

/**
 * A global Pinia plugin responsible for automatically sending notifications after an action is performed.
 * Uses the $onAction mechanism to listen for specific operations in the 'tickets' store.
 * * @param {Object} context - The plugin context provided by Pinia.
 * @param {import('pinia').PiniaCustomProperties} context.store - The store instance to which the plugin is attached.
 * @returns {void}
*/
export function piniaNotificationsPlugin({ store }) {
  if (store.$id === 'tickets') {
    store.$onAction(({ name, after, onError }) => {
      const notificationStore = useNotificationStore();

      if (name === 'updateTicketStatus') {
        after(() => notificationStore.notify('Zgłoszenie zostało zaktualizowane!', 'success'));
        onError(() => notificationStore.notify('Wystąpił błąd podczas aktualizacji!', 'error'));
      }

      if (name === 'resetTickets') {
        after(() => notificationStore.notify('Baza danych została pomyślnie zresetowana!', 'success'));
        onError(() => notificationStore.notify('Wystąpił błąd podczas resetowania bazy.', 'error'));
      }
    });
  }
}
