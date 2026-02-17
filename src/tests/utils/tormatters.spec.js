import { describe, it, expect } from 'vitest'
import { formatDate, statusLabels } from '@/utils/formatters'

describe('formatters.js', () => {
  it('poprawnie formatuje datę', () => {
    const testDate = '2024-02-06T10:30:00';
    const result = formatDate(testDate);
    
    expect(result).toContain('6 lut 2024'); 
  })

  it('zwraca poprawne etykiety statusów', () => {
    expect(statusLabels.new).toBe('Nowe');
    expect(statusLabels.closed).toBe('Zamknięte');
  })
})