import { describe, test, expect } from 'vitest'
import { mount } from '@vue/test-utils';
import Pagination from '../../components/Pagination.vue';

describe('paginations', () => {
    test('renders', () => {
        const pagination = mount(Pagination, {
            props: {
                totalpage: 5
            }
        })
        const button = pagination.findAll('[data-testid="btn"]')
        for (let i = 0; i < button.length; i++) {
            console.log(button[i].text())
            expect(button[i].text()).toContain(String(i + 1));

        }
    })

    test('emits', async () => {
        const paginationComponent = mount(Pagination, {
            props: {
                totalpage: 5
            }
        })
        const button = paginationComponent.findAll('[data-testid="btn"]')

        for (let i = 0; i < button.length; i++) {
            await button[i].trigger('click')
        }

        paginationComponent.vm.myValue = 5
        console.log(paginationComponent.vm.myValue)

        const changePageEmits = paginationComponent.emitted('changePage')
        expect(changePageEmits[4][0]).toEqual(5)
    })
})