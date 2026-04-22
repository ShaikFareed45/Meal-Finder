import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Category = () => {
    const [category,setCategory] = useState([])
    useEffect(()=>{
        FetchCategory()
    },[])
   const  FetchCategory = async()=>{
    const {data} = await axios("https://www.themealdb.com/api/json/v1/1/categories.php")
    setCategory(data.categories)
   }
  return (
    <div style={{margin:"20px"}}>
    <h2>CATEGORIES</h2>
<hr className='hori-line'/>
<div className='card-container'>
{
    category && category.length > 0 && category.map((ele,_i)=>(
<Link to={`/category/${ele.strCategory}`} style={{ textDecoration: "none"}} key={ele.idCategory}>
<div className="card" >
        <img src={ele.strCategoryThumb} />
        <span className="badge">
          {ele.strCategory.toUpperCase()}
        </span>
      </div></Link>
    ))
}
</div>

</div>

  )
}

export default Category