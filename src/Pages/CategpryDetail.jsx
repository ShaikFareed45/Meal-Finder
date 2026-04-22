import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Link } from 'react-router-dom'

const CategpryDetail = () => {
  const [detail, setDetail] = useState([])
  const [description, setDescription] = useState(null)
  const [meal,setMeal] = useState([])
  const { id } = useParams()

console.log(detail)
  useEffect(() => {
    fetchMeals()
    fetchCategoryDescription()
  }, [id])

  const fetchMeals = async () => {
    const { data } = await axios(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${id}`)
    setDetail( data.meals || [] )
  }

  const fetchCategoryDescription = async () => {
    const { data } = await axios(`https://www.themealdb.com/api/json/v1/1/categories.php`)
    const matchedCategory = data.categories.find((cat) => cat.strCategory === id)
    setDescription(matchedCategory)
  }

 const fetchMeal = async()=>{
  const {data} = await axios(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
  setMeal(data)
 }

  return(
    <div>
      {description && (
        <div className='cardstyle p-3 m-3'>
          <h2 style={{color:"orangered"}}>{description.strCategory}</h2>
          <p>{description.strCategoryDescription}</p>
        </div>
      )}
      <div className='container-fluid'>
        <h2 className='m-4'>MEALS</h2>
        <hr className='hori-line ms-4'/>
  <div className="card-container">
          {detail.map((meal) => (
              <Link to={`/meal/${meal.idMeal}`} key={meal.idMeal} style={{ textDecoration: "none" }}>
              <div className="card">
                <img src={meal.strMealThumb} alt={meal.strMeal}/>
                <h6>{meal.strMeal}</h6>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CategpryDetail