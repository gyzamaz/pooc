/**
 * @type {import('@/stores/tickets').Ticket[]}
 */
export const mockTickets = [
  {
    id: 1,
    customerName: "Jan Kowalski",
    subject: "Problem z logowaniem",
    description: "Nie mogę się zalogować do systemu od wczoraj. Wyświetla się błąd 403.",
    priority: "high",
    status: "new",
    createdAt: "2024-02-06T10:30:00"
  },
  {
    id: 2,
    customerName: "Anna Nowak",
    subject: "Błąd faktury",
    description: "Kwota na fakturze FV/2024/01 jest zawyżona o 100 zł.",
    priority: "medium",
    status: "in_progress",
    createdAt: "2024-02-07T11:15:00"
  },
  {
    id: 3,
    customerName: "Marek Woźniak",
    subject: "Zmiana adresu",
    description: "Proszę o aktualizację adresu do korespondencji na ul. Wiejską 5.",
    priority: "low",
    status: "closed",
    createdAt: "2024-02-08T09:00:00"
  },
  {
    id: 4,
    customerName: "Katarzyna Kwiatkowska",
    subject: "Brak dostępu do modułu Pro",
    description: "Mimo opłacenia subskrypcji, moduł Pro jest nadal zablokowany.",
    priority: "high",
    status: "new",
    createdAt: "2024-02-08T14:20:00"
  },
  {
    id: 5,
    customerName: "Piotr Zieliński",
    subject: "Zapytanie o ofertę",
    description: "Chciałbym poznać szczegóły oferty dla małych przedsiębiorstw.",
    priority: "low",
    status: "in_progress",
    createdAt: "2024-02-09T08:45:00"
  },
  {
    id: 6,
    customerName: "Zofia Lewandowska",
    subject: "Aplikacja mobilna się zawiesza",
    description: "Po ostatniej aktualizacji na iOS aplikacja wyłącza się przy starcie.",
    priority: "high",
    status: "new",
    createdAt: "2024-02-09T16:10:00"
  },
  {
    id: 7,
    customerName: "Robert Mazur",
    subject: "Reset hasła",
    description: "Nie otrzymuję maila z linkiem do resetu hasła. Sprawdzałem SPAM.",
    priority: "medium",
    status: "closed",
    createdAt: "2024-02-10T12:00:00"
  },
  {
    id: 8,
    customerName: "Magdalena Bąk",
    subject: "Duplikat konta",
    description: "Prawdopodobnie mam dwa konta na ten sam adres e-mail. Proszę o scalenie.",
    priority: "medium",
    status: "in_progress",
    createdAt: "2024-02-10T15:30:00"
  },
  {
    id: 9,
    customerName: "Tomasz Lis",
    subject: "Błąd w raporcie miesięcznym",
    description: "Dane w raporcie za styczeń nie sumują się poprawnie w kolumnie B.",
    priority: "high",
    status: "new",
    createdAt: "2024-02-11T10:05:00"
  },
  {
    id: 10,
    customerName: "Karolina Dudek",
    subject: "Podziękowanie za pomoc",
    description: "Chciałam podziękować panu z infolinii za szybkie rozwiązanie problemu.",
    priority: "low",
    status: "closed",
    createdAt: "2024-02-11T13:40:00"
  }
];