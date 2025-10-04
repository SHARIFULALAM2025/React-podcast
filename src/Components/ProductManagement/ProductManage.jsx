import React from 'react';
import useCustomHook from '../Hooks/Hook';


const ProductManage = ({ inputHandel }) => {
    const [product,setProduct]=useCustomHook("")
    const [price,setPrice]=useCustomHook("")
    const [description, setDescription] = useCustomHook('')
  const Handel = (e) => {
    e.preventDefault()

    const newProduct = {
      name: product,
      price: price,
      des: description,
    }
    inputHandel(newProduct)
  }
  return (
    <div>
      <form onSubmit={Handel}>
        <input
          className="border-2 border-red-600 p-4"
          type="text"
          name="name"
          placeholder="Enter your text"
          onChange={setProduct}
          value={product}
        />
        <br></br>
        <input
          className="border-2 border-red-600 p-4 mt-3"
          type="number"
          name="price"
          placeholder="Enter your price"
          onChange={setPrice}
          value={price}
        />
        <br></br>
        <textarea
          placeholder="product description"
          onChange={setDescription}
          className="border-2 border-red-600 p-4 mt-3"
          name="text"
          value={description}
          id=""
        ></textarea>
        <br></br>
        <input
          type="submit"
          className="bg-pink-600 text-black font-extrabold px-3 py-2"
        />
      </form>
    </div>
  )
}

export default ProductManage;