import React, { useEffect, useState } from 'react'
import { GiKnifeFork } from "react-icons/gi";
import { MdOutlineSegment } from "react-icons/md";
import axios from 'axios'
import { Link } from 'react-router-dom';


const Header = () => {
  const [state,setState] = useState([])

  useEffect(()=>{
    FetchHandler()
  },[]) 

  const FetchHandler = async ()=>{
    const {data} = await axios("https://www.themealdb.com/api/json/v1/1/categories.php")
    setState(data.categories)
  }
  return (
    <div className='navbar'>
       <Link to="/" style={{textDecoration:"none"}}><h1 className='header ps-4'><span className='logo'><GiKnifeFork /></span> MEAL FINDER</h1></Link>
        <button className="logo1 pe-4" type="button" data-bs-toggle="offcanvas" data-bs-target="#staticBackdrop" aria-controls="staticBackdrop">
        <MdOutlineSegment />
</button>

<div className="offcanvas offcanvas-end" data-bs-backdrop="static" tabIndex="-1" id="staticBackdrop" aria-labelledby="staticBackdropLabel">
  <div className="offcanvas-header">
    <button type="button" className="btn-close " data-bs-dismiss="offcanvas" aria-label="Close"></button>
  </div> 

  <div className="offcanvas-body">
    <div>
    <table className="table">
  <tbody> 
    
    {state.length > 0 &&
      state.map((ele, _i) => (
        <tr key={_i}>
          <td style={{ width: "100%",fontSize:"11px"}}>
            <Link to={`/category/${ele.strCategory}`} className="category">{ele.strCategory}</Link>
          </td>
        </tr>
      ))}
  </tbody>
</table>
    </div>
  </div>
</div>
    </div>
  )
}

export default Header