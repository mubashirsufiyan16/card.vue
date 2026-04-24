import { test, vi, vitest } from "vitest";
import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import Card from '../../components/Card.vue';
import { createTestingPinia } from "@pinia/testing";
import { createRouter, createWebHistory } from "vue-router";
import { routes } from "../../routes";
import DetailButton from "../../components/DetailButton.vue";

describe('component', () => {
    test('component properly render', () => {
        const router = createRouter({
            history: createWebHistory(),
            routes: routes
        })

        const wrapper = mount(Card, {
            global: {
                plugins: [createTestingPinia(
                    { createSpy: vi.fn }

                ),
                  router
                ],
            },
        })
        expect(wrapper.exists()).toBe(true)
    })
})
    test('detailcomponent render', () => {
        const router = createRouter({
            history: createWebHistory(),
            routes: routes
        })

        const wrapper = mount(Card, {
            global: {
                plugins: [createTestingPinia(
                    { createSpy: vi.fn }

                ),
                  router
                ],
            },
        })
        const detailbtn=wrapper.findComponent(DetailButton)
        expect(detailbtn.exists()).toBe(true)
        // console.log(detailbtn)
        
    })
    test('detailcomponent k andr jo text hai wo render hua', () => {
        const router = createRouter({
            history: createWebHistory(),
            routes: routes
        })

        const wrapper = mount(Card, {
            global: {
                plugins: [createTestingPinia(
                    { createSpy: vi.fn }

                ),
                  router
                ],
            },
        })
        const detailbtn=wrapper.findComponent(DetailButton)
        expect(detailbtn.text()).toString('Details')
        
    })

