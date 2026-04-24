import { expect, test } from "vitest";
import { describe, it, test } from "vitest";
import { mount } from "@vue/test-utils";
import ProductDetail from "../../components/ProductDetail.vue";
import { vi } from "vitest";
import { useRoute, useRouter } from "vue-router";
import { data } from "../../assets/productsData";


vi.mock('vue-router', () => ({
    useRoute: () => ({
        params: {
            id: '1'
        }
    })
}))

// product ki datails render horhi hai ya nh

describe('product detail', () => {
    test('product detail render', () => {
        const wrapper = mount(ProductDetail)
        console.log('mount succesfull')
        expect(wrapper.text()).toContain('BACK')
    })

    //button ka data mil rha hai ya nh

    test('product detail full', () => {
        const wrapper = mount(ProductDetail, {
            props: {
                product: data
            }
        })

        expect(wrapper.props('product')).toEqual(data)
        

    })
})