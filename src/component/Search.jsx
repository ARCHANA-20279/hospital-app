import React from 'react'
import Navigation from './Navigation'

function Search() {
  return (
    <div>
        <Navigation />
        <div className="container">
            <div className="row">
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                    <div className="container">
                        <div className="row">
                            <div className="col col-12 col-sm-12 colmd-12 col-lg-12 col-xl-12 col-xxl-12">
                                <label htmlFor="" className="form-label">Patient id</label>
                                <input type="text" className="form-control" />
                            </div>
                            <div className="col col-12 col-sm-12 colmd-12 col-lg-12 col-xl-12 col-xxl-12">
                                <button className="btn btn-dark">Search</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Search