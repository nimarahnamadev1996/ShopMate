import { createContext, useContext, useEffect, useState } from "react";



export const ProductContext = createContext()


export const ProductProvider = ({children}) => {

  const [products,setProducts] = useState([])
  const [loading,setLoading] = useState(true)
  const [error,setError] = useState(null)


  const fetchProducts = async() => {

    try{
       setLoading(true)

       const res = await fetch(`/api/products`)

       if(!res.ok) throw new Error('failed to fetch products')

       const data = await res.json()
       setProducts(data)

    }catch(err){
       setError(err.message)
    }finally{
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  },[])
 
    return(
       <ProductContext.Provider
        value={{products,loading,error}}>
         {children}
       </ProductContext.Provider>
    )

}



export const useProductContext = () => {
    return useContext(ProductContext);
}