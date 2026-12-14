import React from 'react'

function WatchLists({ watchList, onRemove }) {
  return (
    <div id="watchlist" className="row justify-content-center my-4">
        <div className="col-lg-8">
            <h2 className="text-center mb-3">
               {watchList.length} {watchList.length <= 1 ? 'Movie' : 'Movies' } in your list
            </h2>

            {watchList.length === 0 ? (
                <p className="text-center text-muted">No movies added yet.</p>
            ) : (
                <ul className="list-group shadow-sm">
                    {
                        watchList.map((list) => (
                            <li key={list.id} className="list-group-item list-group-item-action d-flex justify-content-between align-items-center">
                                <div>
                                    <span className="fw-semibold">{list.title}</span>
                                    <span className="text-muted ms-2">({list.year})</span>
                                </div>
                                <button className="btn btn-outline-danger btn-sm" onClick={() => onRemove(list.id)}>Remove</button>
                            </li>
                        ))
                    }
                </ul>
            )
            }
        </div>
    </div>
  )
}

export default WatchLists
