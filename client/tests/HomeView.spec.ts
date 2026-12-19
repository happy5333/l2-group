import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import HomeView from '../src/views/HomeView.vue'

describe('HomeView', () => {
  it('displays the application name', () => {
    const wrapper = mount(HomeView, {
      props: { appName: 'L2 集团系统' }
    })

    expect(wrapper.text()).toContain('L2 集团系统')
    expect(wrapper.text()).toContain('前端基础工程已初始化')
  })
})
