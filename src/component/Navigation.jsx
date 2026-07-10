import React from 'react'

function Navigation() {
  return (
    <div>
<nav
  className="navbar navbar-expand-lg navbar-dark"
  style={{ backgroundColor: "green" }}
></nav>
        <nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">PET INFO</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
      <div class="navbar-nav">
        <a class="nav-link active" aria-current="page" href="/">ADD</a>
        <a class="nav-link" href="/search">SEARCH</a>
        <a class="nav-link" href="/delete">DELETE</a>
        <a class="nav-link" href="/view">VIEW</a>
      </div>
    </div>
  </div>
</nav>
    </div>
  )
}

export default Navigation