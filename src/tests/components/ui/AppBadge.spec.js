import { mount } from '@vue/test-utils'
import AppBadge from '@/components/ui/AppBadge.vue'

describe('AppBadge.vue', () => {
  it('renderuje poprawnie tekst ze slota', () => {
    const wrapper = mount(AppBadge, {
      slots: { default: 'Nowe zgłoszenie' }
    })
    
    expect(wrapper.text()).toContain('Nowe zgłoszenie')
  })

  it('ustawia/dodaje odpowiednie klasy dla variant i size', () => {
    const wrapper = mount(AppBadge, {
      props: { 
        variant: 'success', 
        size: 'lg' 
      }
    })
    
    expect(wrapper.classes()).toContain('badge--success')
    expect(wrapper.classes()).toContain('badge--size-lg')
  })
})