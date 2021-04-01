import { expect } from 'chai'
import { shallowMount } from '@vue/test-utils'
import SearchField from '@/components/SearchField.vue'

describe('SearchField.vue', () => {
  it('renders props.msg when passed', () => {
    const msg = 'new message'
    const wrapper = shallowMount(SearchField, {
      props: { msg }
    })
    expect(wrapper.text()).to.include(msg)
  })
})
