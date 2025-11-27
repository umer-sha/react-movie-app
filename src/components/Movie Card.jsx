import React from 'react'

const MovieCard = ({ movie }) => {

  const { title, vote_average, poster_path, release_date, original_language } = movie;

  return (
    <div className='movie-card'> 
      <img 
        src={poster_path ? `https://image.tmdb.org/t/p/w500/${poster_path}` : `/No-movie.png`} 
        alt={title} 
      />

      <div className='mt-4'>
        <h3>{title}</h3>

        <div className='content'>
          <div className='rating'>
            <img src="star.svg" alt="star Icon" style={{width: '20px', height: '20px'}}/>
            <p>{vote_average ? vote_average.toFixed(1) : 'N/A' }</p> 
          </div>

          <span>.</span>
          <p className="lang">{original_language || "N/A"}</p>
          <span>.</span>
          <p className="year">{release_date.split('-')[0] || "N/A"}</p>     
        </div>
      </div>
    </div>
  )
}

export default MovieCard;
