 import { useEffect, useState } from "react"


function Products(){ 
  let [product, setproduct] = useState([])
 async function fetchPro () {
  try{
    let fetchData =await fetch(`https://fakestoreapi.com/products`)
    let response = await fetchData.json()
    setproduct(response)
  }catch(err){
    console.log(err)
  }
}
 useEffect(() => {
  fetchPro()
}
 ,[])
 console.log(product)
   return (
    <div className="flex flex-wrap gap-4 mt-2 justify-center items-center ">
      {product.map((item) => (
        // <Link to={`/products/${item.id}`}>
            <div className="w-50 h-82 hover:cursor-pointer  bg-white">
                <div className="flex flex-col gap-2" key={item.id}>
                    <img className="w-full min-h-50 max-h-50" src={item.image} alt="product image" />
                    <div className="flex flex-col gap-1 p-2.5">
                        <h1 className="h-10 text-sm line-clamp-2">{item.title}...</h1>
                        <h1 className="text-orange-500 text-lg">Rs.{item.price * 100}</h1>
                        <div className="flex gap-1 text-md">
                        <p className="text-gray-500">⭐{item.rating.rate}</p>
                        <p className="text-gray-500">({item.rating.count})</p>
                        </div>
                    </div>
                    
                </div>
            </div>
        // </Link>
      ))}
    </div>
    
  )
}

export default Products
