
// {
//     "id": 4,
//     "title": "Handmade Fresh Table",
//     "slug": "handmade-fresh-table",
//     "price": 687,
//     "description": "Andy shoes are designed to keeping in...",
//     "category": {
//       "id": 5,
//       "name": "Others",
//       "image": "https://placehold.co/600x400",
//       "slug": "others"
//     },
//     "images": [
//       "https://placehold.co/600x400",
//       "https://placehold.co/600x400",
//       "https://placehold.co/600x400"
//     ]
//   }

export type ProductType = {
    id: number,
    title: string,
    price: number,
    description: string
    images: string[]
    
}

export type ProductRequest = {
    title: string
    price: number
    description: string
    categoryId: number
    images: string[]
}