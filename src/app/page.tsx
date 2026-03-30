'use client'

import { useState } from 'react'
import ProductCard from './components/ProductCard'

type Product = {
  name: string
  price: number
  imageSrc: string
  currency: string
  inStock_text: string
  inStock?: boolean
  id: number
  counter: number
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([
    {
      name: 'iPhone 15',
      price: 89990,
      imageSrc: './airPods.webp',
      inStock: true,
      currency: '$',
      inStock_text: 'В наличии',
      id: 1,
      counter: 0,
    },
    {
      name: 'MacBook Air',
      price: 99990,
      imageSrc: './macbook.webp',
      inStock: true,
      currency: '$',
      inStock_text: 'В наличии',
      id: 2,
      counter: 0,
    },
    {
      name: 'AirPods Pro',
      price: 24990,
      imageSrc: './IPhone.png',
      inStock: false,
      currency: '$',
      inStock_text: 'В наличии',
      id: 3,
      counter: 0,
    },
  ])

  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    imageSrc: '',
    currency: '',
    inStock_text: '',
    inStock: true,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setNewProduct((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleInStockChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewProduct((prev) => ({
      ...prev,
      inStock: e.target.checked,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const product: Product = {
      name: newProduct.name,
      price: parseFloat(newProduct.price) || 0,
      imageSrc: newProduct.imageSrc,
      currency: newProduct.currency,
      inStock_text: newProduct.inStock_text,
      inStock: newProduct.inStock,
      id: Date.now(), // уникальный id
      counter: 0,
    }

    setProducts((prev) => [...prev, product])

    // сброс формы
    setNewProduct({
      name: '',
      price: '',
      imageSrc: '',
      currency: '',
      inStock_text: '',
      inStock: true,
    })
  }

  return (
    <div className="flex flex-col p-6 gap-6">
      {/* Список существующих карточек */}
      <div className="flex flex-wrap gap-[200px]">
        {products.map((el) => (
          <ProductCard
            key={el.id}
            name={el.name}
            price={el.price}
            imageSrc={el.imageSrc}
            inStock={el.inStock}
            currency={el.currency}
            inStock_text={el.inStock_text}
            id={el.id}
            counter={el.counter}
          />
        ))}
      </div>

      {/* Форма для новой карточки */}
      <form onSubmit={handleSubmit} className="border p-4 rounded-lg max-w-lg">
        <h2 className="text-2xl mb-4">Создать новую карточку</h2>

        <label className="block mb-1">Имя</label>
        <input
          type="text"
          name="name"
          value={newProduct.name}
          onChange={handleChange}
          className="border rounded p-2 mb-3 w-full"
          placeholder="Введите имя"
        />

        <label className="block mb-1">Цена</label>
        <input
          type="text"
          name="price"
          value={newProduct.price}
          onChange={handleChange}
          className="border rounded p-2 mb-3 w-full"
          placeholder="Введите цену"
        />

        <label className="block mb-1">Ссылка на картинку</label>
        <input
          type="text"
          name="imageSrc"
          value={newProduct.imageSrc}
          onChange={handleChange}
          className="border rounded p-2 mb-3 w-full"
          placeholder="URL изображения"
        />

        <label className="block mb-1">Currency</label>
        <input
          type="text"
          name="currency"
          value={newProduct.currency}
          onChange={handleChange}
          className="border rounded p-2 mb-3 w-full"
          placeholder="$"
        />

        <label className="block mb-1">Текст наличия</label>
        <input
          type="text"
          name="inStock_text"
          value={newProduct.inStock_text}
          onChange={handleChange}
          className="border rounded p-2 mb-3 w-full"
          placeholder="В наличии / Нет в наличии"
        />

        <label className="inline-flex items-center mb-3">
          <input
            type="checkbox"
            checked={newProduct.inStock}
            onChange={handleInStockChange}
            className="mr-2"
          />
          Есть в наличии
        </label>

        <button
          type="submit"
          className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
        >
          Создать карточку
        </button>
      </form>
    </div>
  )
}
