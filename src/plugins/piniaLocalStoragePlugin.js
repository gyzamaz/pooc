/**
 * Pinia plugin responsible for data persistence.
 * Automatically synchronizes ticket status with LocalStorage whenever a change occurs in the 'tickets' store.
 * * @param {Object} context - The plugin context provided by Pinia.
 * @param {import('pinia').PiniaCustomProperties} context.store - The store instance to which the plugin is attached.
 * @returns {void}
*/
export function piniaLocalStoragePlugin({ store }) {
  if (store.$id === 'tickets') {
    store.$subscribe((mutation, state) => {
      localStorage.setItem('crm_tickets', JSON.stringify(state.tickets));
    });
  }
}