import { Link } from "react-router-dom";

const MovieCard = ({ id, title, description, posterURL, rating }) => {
  return (
    <Link to={`/details/${id}`} style={{ textDecoration: "none", color: "inherit" }}>
      <div className="movie-card">
        <img src={posterURL} alt={title} />
        <h3>{title}</h3>
        <p>{description}</p>
        <p className="rating">⭐ {rating}</p>
      </div>
    </Link>
  );
};

export default MovieCard;
