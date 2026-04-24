import { describe, test, expect } from 'vitest'
import { mount } from '@vue/test-utils';
import BaseCard from '../../components/BaseCard.vue';
describe("basecard", () => {
    test("renders", () => {
        const basecard = mount(BaseCard, {
            slots: {
                "card-img-slot": "<h1>my para </h1>"
            },
            props: {

            }
        });

        expect(basecard.exists()).toBe(true)

        console.log(basecard.text())
        expect(basecard.text()).toContain("No")

    })
})

