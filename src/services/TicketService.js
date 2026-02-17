import { mockTickets } from '@/data/mockTickets';

/**
 * Service managing ticket data (Tickets).
 * Implements the Singleton pattern to ensure a single, consistent database instance in application memory.
 * Simulates network latency using Promise and setTimeout objects.
*/
class TicketService {
  /**
   * Creates a TicketService instance or returns an existing one (Singleton).
   * Initializes the database based on test data (mockTickets).
  */
  constructor() {
    if (!TicketService.instance) {
      /**
       * Private in-memory database (array).
       * @type {Array<Object>}
       * @private
      */
      this._db = [...mockTickets];
      TicketService.instance = this;
    }
    return TicketService.instance;
  }

  /**
   * Fetches all tickets from the database.
   * Simulates a network latency of 800ms.
   * * @returns {Promise<Array<Object>>} A promise returning a copy of the ticket array.
  */
  async getAll() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([...this._db]);
      }, 800);
    });
  }

  /**
   * Updates the status of a specific ticket.
   * Simulates a network latency of 300ms.
   * * @param {number} id - The unique ticket identifier.
   * @param {string} newStatus - The new status value to set.
   * @returns {Promise<Object>} A promise returning the updated ticket object.
   * @throws {Error} Throws an error if a ticket with the given ID is not found.
  */
  async updateStatus(id, newStatus) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const index = this._db.findIndex(t => t.id === id);
        if (index !== -1) {
          // Create a new object (immutability) to avoid reactivity issues
          this._db[index] = { ...this._db[index], status: newStatus };
          resolve(this._db[index]);
        } else {
          reject(new Error("Ticket not found"));
        }
      }, 300);
    });
  }
}

/**
 * Frozen service instance (Singleton).
 * Object.freeze prevents external modifications to the service structure.
*/
const instance = new TicketService();
Object.freeze(instance);

export default instance;