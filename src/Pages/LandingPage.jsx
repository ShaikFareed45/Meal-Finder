import React, { useState } from 'react'
import { FaSearch } from "react-icons/fa";
import axios from "axios";
import { Link } from "react-router-dom";
import Category from "./Category";

const LandingPage = () => {

  const [search, setSearch] = useState("")
  const [results, setResults] = useState([])

  const handleSearch = async () => {
    if (search === "") return;

    const res = await axios(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
    );

    setResults(res.data.meals || [])
  }

  return (
    <>
      {/* SEARCH SECTION */}
      <div className='bg'>
        <div className='search'>
          <input
            type="text"
            className='inp'
            placeholder='Search Recipes Here....'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <span
            className='icon'
            onClick={handleSearch}
            style={{ cursor: "pointer" }}
          >
            <FaSearch />
          </span>
        </div>

        <div className='text-center' style={{ color: "white" }}>
          <h1>What are your favorite cuisines?</h1>
          <p>PERSONALIZE YOUR EXPERIENCE</p>
        </div>
      </div>

      {/* SEARCH RESULTS SECTION */}
      {results.length > 0 && (
        <div style={{ margin: "20px" }}>
          <h2>SEARCH RESULTS</h2>
          <hr />

          <div className="card-container">
            {results.map((meal) => (
              <Link
                to={`/meal/${meal.idMeal}`}
                key={meal.idMeal}
                style={{ textDecoration: "none" }}
              >
                <div className="card">
                  <img src={meal.strMealThumb} alt={meal.strMeal} />
                  <h6>{meal.strMeal}</h6>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
      {/* CATEGORY SECTION BELOW */} 
      <Category />
    </>
  )
}

export default LandingPage