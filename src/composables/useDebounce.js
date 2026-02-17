/**
 * Stops execution of a function, 
 * until a specified time (delay) has passed since its last call.
 * 
 * * @param {Function} fn - Function to debounce
 * @param {number} delay - Time in milliseconds to wait before invoking the function
 * @returns {Function} - Debounced function 
 */
export function useDebounce(fn, delay = 300) {
  let timeoutId;

  return function (...args) {
    clearTimeout(timeoutId);
    
    timeoutId = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}