import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { IoHomeSharp } from "react-icons/io5";
import { RiArrowRightDoubleLine } from "react-icons/ri";
import { Link } from "react-router-dom";
import { FaSpoon } from "react-icons/fa6";
import { IoIosCheckboxOutline } from "react-icons/io";





const MealDetail = () => {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);

  useEffect(() => {
    fetchMeal();
  }, [id]);

  const fetchMeal = async () => {
    const res = await axios(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
    );
    setMeal(res.data.meals[0]);
  };

  if (!meal) return <h2>Loading...</h2>;

  return (
    <div className="meal-wrapper">
  <div className="backgd">
  <Link  
    to={`/category/${meal.strCategory}`} 
    style={{ color: "white", textDecoration: "none" }}
  >
    <IoHomeSharp />
  </Link>
  <RiArrowRightDoubleLine style={{ margin: "0 8px" }} />
  <span>{meal.strMeal}</span>
</div>
      <h2 className="page-title">MEAL DETAILS</h2>
      <hr className='hori-line'/>
      <div className="meal-top-section">

        {/* LEFT IMAGE */}
        <div className="meal-left">
          <img src={meal.strMealThumb} alt={meal.strMeal} />
        </div>

        {/* RIGHT DETAILS */}
        <div className="meal-right">

          <h2 className="meal-name">{meal.strMeal}</h2>

          <p><b>CATEGORY:</b> {meal.strCategory}</p>

{/* TAGS */}
{meal.strTags && (
  <div className="tags-row">
    <span className="label-text">Tags :</span>
    {meal.strTags.split(",").map((tag, index) => (
      <span key={index} className="tag-style">
        {tag}
      </span>
    ))}
  </div>
)}
{/* SOURCE */}
{meal.strSource && (
  <div className="source-row">
    <span className="label-text">Source :</span>
    <a
      href={meal.strSource}
      target="_blank"
      rel="noopener noreferrer"
      className="source-link"
    >
      {meal.strSource}
    </a>
  </div>
)}

          <div className="ingredients-box">
  <h4>Ingredients</h4>

  <div className="ingredients-list">
    {Array.from({ length: 20 }).map((_, i) => {
      const ingredient = meal[`strIngredient${i + 1}`];

      if (ingredient && ingredient.trim() !== "") {
        return (
          <div key={i} className="ingredient-row">
            <div className="number-box">{i + 1}</div>
            <span>{ingredient}</span>
          </div>
        );
      }
      return null;
    })}
  </div>
</div>
        </div>
      </div>

      {/* MEASURE SECTION */}
      <div className="measure-section">
        <h4>Measure:</h4>
        <div className="measure-grid">
          {Array.from({ length: 20 }).map((_, i) => {
            const measure = meal[`strMeasure${i + 1}`];
            if (measure && measure !== "") {
              return <p key={i}><span style={{color:"orangered",padding:"5px"}}><FaSpoon /></span>{measure}</p>;
            }
            return null;
          })}
        </div>
      </div>

      {/* INSTRUCTIONS */}
      <div className="instructions-section">
        <h4>Instructions:</h4>
        {meal.strInstructions.split(".").map((step, index) => {
          if (step.trim() !== "") {
            return <p key={index} ><span style={{color:"orangered",padding:"5px"}}><IoIosCheckboxOutline /></span> {step}.</p>;
          }
          return null;
        })}
      </div>

    </div>
  );
};

export default MealDetail;