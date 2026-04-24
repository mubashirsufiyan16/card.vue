import { ref } from "vue"
export const data = ref([
    {
        id: 1,
        name: "SHOES",
        price: "$5000.00",
        image: "https://images.unsplash.com/photo-1543652711-77eeb35ae548?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description: "Comfortable Shoes"
    },
    {
        id: 2,
        name: "CAP",
        price: "$2.500.00",
        image: "https://images.unsplash.com/photo-1620743364195-6915419c6dc6?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description: "Stylish Cap"
    },
    {
        id: 3,
        name: "SHIRT",
        price: "$1500.00",
        image: "https://images.unsplash.com/photo-1574180566232-aaad1b5b8450?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description: "Stylish T.Shirt"
    },
    {
        id: 4,
        name: "PANTS",
        price: "$1250.00",
        image: "https://swaggy.pk/cdn/shop/files/Black_White_Bold_Simple_Fashion_Product_Promotion_Landscape_Banner_1920_x_850_px_1900_x_1100_px_400_x_533_px_720_x_1080_px_44.jpg?v=1731750789",
        description: "Formal Pant"
    },
    {
        id: 5,
        name: "MEN'S CASUAL COATS",
        price: "$2000.00",
        image: "https://www.overshopping.pk/images/uploads/1332020113218_p.jpg",
        description: "Casual Coats"
    },
    {
        id: 6,
        name: "DENIM JEANS",
        price: "$1700.00",
        image: "https://zellbury.com/cdn/shop/files/MD221054-DARKBLUE-1.jpg?v=1711706452",
        description: "Denim Jeans"
    },
    {
        id: 7,
        name: "LEATHER JACKET",
        price: "$5000.00",
        image: "https://auleatherx.com/cdn/shop/files/mens-red-leather-biker-jacket.webp?v=1722346867",
        description: "Winter Jacket"
    },
    {
        id: 8,
        name: "SNEAKERS",
        price: "$2300.00",
        image: "https://oshi.pk/cdn/shop/files/white-casual-sneaker-for-men-copy-16373-585_61362278-ffed-4322-8484-b4fde2b08ff4.jpg?v=1734429348",
        description: "Comfortable shoes"
    },
    {
        id: 9,
        name: "WATCH",
        price: "$3200.00",
        image: "https://i5.walmartimages.com/seo/Poedagar-Men-Watch-Luxury-Business-Quartz-Watches-Stainless-Stain-Strap-Sport-Chronograph-Men-39-s-Wristwatch-Waterproof-Luminous-Quartz-Wristwatches_7b31bf36-11cf-4c68-8dfd-e630bc9a93f6.284ee349d31df69a9da1c2d294e2aade.jpeg",
        description: "Rolex Watch"
    },
    {
        id: 10,
        name: "SUNGLASSES",
        price: "$950.00",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZxIL52RWCH3ZSnNxRweH7ZpzhE4XuHKFv5Q&s",
        description: "Branded Sunglasses"
    },
    {
        id: 11,
        name: "HODDIE",
        price: "$2100.00",
        image: "https://m.media-amazon.com/images/I/415IiOqCvTL._AC_SY1000_.jpg",
        description: "Stylish Hoddie"
    },
    {
        id: 12,
        name: "CAP",
        price: "$999.00",
        image: "https://media.rs-online.com/image/upload/bo_1.5px_solid_white,b_auto,c_pad,dpr_2,f_auto,h_399,q_auto,w_710/c_pad,h_399,w_710/R1370284-01?pgw=1",
        description: "Stylish Cap "
    },
    {
        id: 13,
        name: "FORMAL SHOES",
        price: "$2799.00",
        image: "https://www.ndure.com/cdn/shop/files/1_50fd8e58-4e5f-4d3c-bbd7-d26a0225e2d1.jpg?v=1752840897",
        description: "Comfortable shoes"
    },
])

export function getData(id) {
    const index = data.value.findIndex((item) => Number(id) === item.id)
    return data.value[index]
}