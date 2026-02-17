import { mount } from '@vue/test-utils'
import AppButton from '@/components/ui/AppButton.vue'

describe('AppButton.vue', () => {
  it('renderuje treść przycisku', () => {
    const wrapper = mount(AppButton, {
      slots: { default: 'Zapisz' }
    })
    expect(wrapper.text()).toBe('Zapisz')
  })

  it('blokuje przycisk i dodaje klasę, gdy loading jest true', () => {
    const wrapper = mount(AppButton, {
      props: { loading: true }
    })
    
    expect(wrapper.attributes('disabled')).toBeDefined()
    expect(wrapper.classes()).toContain('btn--loading')
  })

  it('aplikuje poprawny wariant wizualny', () => {
    const wrapper = mount(AppButton, {
      props: { variant: 'ghost' }
    })
    expect(wrapper.classes()).toContain('btn--ghost')
  })
})