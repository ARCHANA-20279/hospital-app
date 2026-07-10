import React, { useEffect, useState } from 'react'
import Navigation from './Navigation'
import axios from 'axios'

function View() {
    const [data,changeData]=useState([])
    const fetchData= ()=>{
     axios .get("https://raw.githubusercontent.com/anishpdm/demo-json-api/refs/heads/main/hospital-data.json").then(
        (response)=>{
          changeData(response.data)
        }
      ).catch()



    }

    useEffect( ()=>{fetchData ()},[])
  

  return (
    <div>
      <Navigation />
<div className="container">
    <div className="row">
        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12-col-xxl-12">
            <div className="container">
                <div className="row">
                  {data.map(
                    (value,index)=>{
                      return( <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">
                        <div class="card">
  <div class="card-body">
    <h5 class="card-title">Patients</h5>
    <p class="patientid">{value.patientId}</p>
        <p class="name">{value.name}</p>
            <p class="age">{value.age}</p>
                <p class="gender">{value.gender}</p>
                    <p class="bloodgroup">{value.bloodGroup}</p>
    <p class="doctor">{value.doctor}</p>
        <p class="room">{value.roomNo}</p>
            <p class="mobile">{value.mobile}</p>






    <a href="#" class="btn btn-primary">view detailse</a>
  </div>
</div>
                    </div>)
                    }
                  )}
                </div>
            </div>
        </div>
    </div>
</div>

    </div>
  )
}

export default View