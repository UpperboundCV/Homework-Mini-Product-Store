export async function getProducts() {
    await new Promise((r) => setTimeout(r, 800));
    const res = await fetch('https://dummyjson.com/products')
    const data = await res.json()
    return data.products
}

export async function getProductById({ params }) {
    console.log(`getProductById:${params.id}`)
    const res = await fetch(`https://dummyjson.com/products/${params.id}`)
    return res.json()
}