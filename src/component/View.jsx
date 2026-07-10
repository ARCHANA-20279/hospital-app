import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Navigation from './Navigation'

function View() {
    const [data,changeData]=useState([])

    const fetchData= ()=>{
        axios.get("https://raw.githubusercontent.com/anishpdm/demo-json-api/refs/heads/main/pet.json").then(
            (response)=>{
                changeData(response.data)
            }
        ).catch()
    }

    useEffect(

        ()=>{fetchData ()},[]
    )
  return (
    <div>
        <Navigation />
         <div classNameName="container" style={{padding:10,margin:50}}>
        <h1 style={{color:"blue" ,marginBottom:50}}>DETAILS OF PET</h1>
        <div className="container"  style={{padding:10,margin:50}}>
            <div className="row">
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                    <div className="container">
                        <div className="row">
                            {data.map(
                                (value,index)=>{
                                    return(
                                        <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-6 col-xxl-6">
                                <div class="card" style={{width: "18rem;"}}>
  <img src={value.image} class="card-img-top" alt="..."/>
  <div class="card-body">
    <h5 class="card-title">Pets</h5>
    <p class="petName">{value.petName}</p>
        <p class="species">{value.species}</p>

    <p class="breed">{value.breed}</p>

    <p class="age">{value.age}</p>

    <p class="adoptionprice">
        {value.adoptionFee}
    </p>

    <p class="gender">{value.gender}</p>

    <a href="#" class="btn btn-primary">Go somewhere</a>
  </div>
</div>
                            </div>
                                    )
                                }
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    </div>
  )
}

export default View