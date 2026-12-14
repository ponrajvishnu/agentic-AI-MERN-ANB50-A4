import React from 'react'

function MovieCard({ key, title, genre, year, rating, poster, added, onAdd }) {
  return (
    <div className="col-md-4 mb-4" key = {key}>
      <div className="card shadow-sm h-100">
        <div className="card-body d-flex flex-column">
            <img className="card-img-top w-100 mb-3" src={poster} alt={title} style={{height: "390px", objectFit: "contain" }} />
            <h3 className="text-center fw-bold mb-2">{title}</h3>
            <div className="text-center mb-3">
                {
                    genre.split(", ").map((g) => (
                        <span key={g} className="badge rounded-pill text-bg-secondary me-1">{g}</span>
                    ))
                }
            </div>
            <div className="d-flex justify-content-between border-top pt-2 mb-3">
                <span className="text-muted">📅 {year}</span>
                <span className="badge text-bg-warning fs-6">⭐ {rating}</span>
            </div>
            <button className="btn btn-watchlist w-100 mt-auto" onClick={onAdd} disabled={added}>
                {
                    added ? 'Added' : 'Add to watchlist'
                }
            </button>
        </div>
      </div>
    </div>
  )
}

export default MovieCard
