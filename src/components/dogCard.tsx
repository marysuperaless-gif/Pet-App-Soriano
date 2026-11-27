
import type { Dog } from "../types/dogs";

interface DogCardProps {
  dog: Dog;
}

const DogCard = ({ dog }: DogCardProps) => {
  return (
    <article className="dog-card">
      <div className="dog-image-container">
        <img
          src={dog.image}
          alt={`${dog.breed} dog`}
          className="dog-image"
        />
      </div>

      <div className="dog-information">
        <div>
          <span className="breed-label">
            PAWPRINTS
          </span>

          <h2>{dog.breed}</h2>

          <p>{dog.description}</p>
        </div>

      </div>
    </article>
  );
};

export default DogCard;
