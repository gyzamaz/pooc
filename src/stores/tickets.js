import { defineStore } from 'pinia';
import TicketService from '@/services/TicketService';


/**
 * @typedef {Object} Ticket
 * @property {number} id
 * @property {string} customerName
 * @property {string} subject
 * @property {string} description
 * @property {'new' | 'in_progress' | 'closed'} status
 * @property {'low' | 'medium' | 'high'} priority
 * @property {string} createdAt
 */

export const useTicketsStore = defineStore('tickets', {
  state: () => ({
    tickets: JSON.parse(localStorage.getItem('crm_tickets')) || [],
    loading: false,
    filterStatus: 'all',
    filterPriority: 'all',
    searchQuery: '',
    sortKey: 'id',
    sortOrder: 'desc'
  }),

  actions: {
    async fetchTickets() {
      if (this.tickets.length > 0) return;
      
      this.loading = true;
      try {
        const result = await TicketService.getAll();
        this.tickets = result;
      } finally {
        this.loading = false;
      }
    },

    toggleSort(key) {
      if (this.sortKey === key) {
        this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
      } else {
        this.sortKey = key;
        this.sortOrder = 'asc';
      }
    },
    
    async updateTicketStatus(id, newStatus) {
      const ticket = this.tickets.find(t => t.id === id);
      if (ticket) {
        ticket.status = newStatus;
      }
    },

    async resetTickets() {
      this.loading = true;
      localStorage.removeItem('crm_tickets');
      const result = await TicketService.getAll();
      this.tickets = result;
      this.loading = false;
    },

    async resetToDefault() {
      localStorage.removeItem('crm_tickets');
      this.tickets = [];
      await this.fetchTickets();
    },
  },

  getters: {
    filteredTickets: (state) => {
      return state.tickets.filter(ticket => {
        const matchStatus = state.filterStatus === 'all' || ticket.status === state.filterStatus;
        const matchPriority = state.filterPriority === 'all' || ticket.priority === state.filterPriority;
        
        return matchStatus && matchPriority;
      });
    },
    isTicketsActive: (state) => (currentRouteName) => {
      const ticketRoutes = ['TicketsList', 'TicketDetail'];
      return ticketRoutes.includes(currentRouteName);
    },   
    getTicketById: (state) => (id) => {
      return state.tickets.find(t => t.id === Number(id));
    },
    ticketStats: (state) => {
      return state.tickets.reduce((acc, ticket) => {
        acc.total++;
        
        if (acc.byStatus[ticket.status] !== undefined) {
          acc.byStatus[ticket.status]++;
        }
        
        if (acc.byPriority[ticket.priority] !== undefined) {
          acc.byPriority[ticket.priority]++;
        }

        if (ticket.priority === 'high' && ticket.status !== 'closed') {
          acc.critical++;
        }
        
        return acc;
      }, { 
        total: 0, 
        critical: 0,
        byStatus: { new: 0, in_progress: 0, closed: 0 },
        byPriority: { low: 0, medium: 0, high: 0 }
      });
    },
    processedTickets() {
      let result = [...this.filteredTickets];

      if (this.searchQuery.trim()) {
        const query = this.searchQuery.toLowerCase();
        result = result.filter(ticket => 
          ticket.subject.toLowerCase().includes(query) ||
          ticket.customerName.toLowerCase().includes(query) ||
          ticket.id.toString().includes(query)
        );
      }

      return result.sort((a, b) => {
        let valA = a[this.sortKey];
        let valB = b[this.sortKey];

        if (typeof valA === 'string') valA = valA.toLowerCase();
        if (typeof valB === 'string') valB = valB.toLowerCase();

        if (valA < valB) return this.sortOrder === 'asc' ? -1 : 1;
        if (valA > valB) return this.sortOrder === 'asc' ? 1 : -1;
        return 0;
      });
    }
  }
});
