/**
 * Formatuje datę ISO na czytelny format polski
 * @param {string} dateString 
 * @returns {string}
 */
export const formatDate = (dateString) => {
  if (!dateString) return '';
  return new Intl.DateTimeFormat('pl-PL', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(dateString));
};

export const statusLabels = {
  new: 'Nowe',
  in_progress: 'W trakcie',
  closed: 'Zamknięte'
};

export const priorityLabels = {
  low: 'Niski',
  medium: 'Średni',
  high: 'Wysoki'
};