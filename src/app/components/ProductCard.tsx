// components/ProductCard.tsx

'use client'

import { useState } from 'react'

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

export default function ProductCard(product: Product) {
  const [isLike, setIsLike] = useState(false)
  const [counter, setCounter] = useState(0)
  const [opis, setOpis] = useState(false)
  const [del, setDel] = useState(true)

  const handleLikeClick = () => {
    setIsLike((prev) => !prev)
    setCounter((prev) => prev + 1)
    setDel((prev) => !prev)
  }

  return (
    <div className={`${del?'block':'hidden'}`}>
      <div className="flex flex-col items-center text-center gap-[10px]">
        <img
          className="w-[256px] h-[256px] object-cover"
          src={product.imageSrc}
          alt={product.name}
        />
        <div className="flex flex-col">
          <a className="text-[26px] text-[#64748B]">{product.name}</a>
          <div>
            <a className="text-[26px]">{product.price}</a>
            <a className="text-[26px]">{product.currency}</a>
          </div>
        </div>
        <a
          className={`${
            product.inStock ? 'bg-[#74D48B]' : 'bg-[#D47474]'
          } rounded-[12px] text-[#FFFFFF] text-[32px] p-[10px] items-center w-fit`}
        >
          {product.inStock_text}
        </a>
      </div>

      <div className="flex items-center justify-between mt-4">
        <button
          className={`${
            isLike ? 'bg-[#74D48B]' : 'bg-[#A6A4A4]'
          } rounded-[12px] text-[#FFFFFF] text-[26px] p-[10px] items-center w-fit`}
          onClick={handleLikeClick}
        >
          LIKE
        </button>
        <p>{`кол-во лайков: ${counter}`}</p>
      </div>

      <div className="flex flex-col gap-[20px] mt-4">
        <button
          onClick={() => setOpis(!opis)}
          className="bg-[#A6A4A4] rounded-[12px] text-[#FFFFFF] text-[26px] p-[10px] items-center w-fit"
        >
          описание
        </button>
        <a className={`${opis ? 'flex' : 'hidden'}`}>
          бла‑бла‑бла бла‑бла‑бла бла‑бла‑бла бла‑бла‑бла
        </a>
      </div>
      <button onClick={handleLikeClick} className='bg-[#9e283d] hover:bg-red-700 rounded-[12px] text-[#FFFFFF] text-[26px] p-[10px] items-center w-fit mt-[20px]'>нажми</button>
    </div>
  )
}
