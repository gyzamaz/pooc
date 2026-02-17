import { mount } from '@vue/test-utils'
import AppSelect from '@/components/ui/AppSelect.vue'

describe('AppSelect.vue', () => {
  const defaultProps = {
    modelValue: 'all',
    id: 'test-select',
    label: 'Wybierz status',
    options: { new: 'Nowe', closed: 'Zamknięte' }
  }

  it('renderuje poprawną liczbę opcji', () => {
    const wrapper = mount(AppSelect, { props: defaultProps })
    
    const options = wrapper.findAll('option')
    
    expect(options.length).toBe(3)
    expect(options[1].text()).toBe('Nowe')
  })

  it('emituje zdarzenie update:modelValue po zmianie wyboru', async () => {
    const wrapper = mount(AppSelect, { props: defaultProps })
    
    await wrapper.find('select').setValue('new')
    
    expect(wrapper.emitted()).toHaveProperty('update:modelValue')
    expect(wrapper.emitted('update:modelValue')[0]).toEqual(['new'])
  })
})