import React from 'react'
import ProductList from './components/ProductList'
import Header from './components/Header'

const App = () => {

 

  return (
   <div>
    <Header/>
    <div className='min-h-screen bg-gray-100 p-6'>
     <h1 className='text-3xl mb-6 font-bold'>Product Catalog</h1>

     <ProductList />
   </div>
   </div>
  )
}

export default App