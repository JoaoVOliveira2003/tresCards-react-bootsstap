import React from "react";

function Card({ titulo, texto }) {
  return (
    <div className="card m-3" style={{ width: "18rem" }}>
      <div className="card-body">
        <h5 className="card-title">{titulo}</h5>
        <p className="card-text">{texto}</p>
        <a href="#" className="btn btn-primary">
          Saiba mais
        </a>
      </div>
    </div>
  );
}

export default Card;
