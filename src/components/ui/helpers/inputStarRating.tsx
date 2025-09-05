import { Star } from 'lucide-react';

interface StarRatingProps {
  setValue: (value: number) => void;
  value: number;
  limit: number;
}
const StarRating = ({ setValue, value, limit }: StarRatingProps) => {
  return (
    <div>
      <div className="flex items-center space-x-2">
        {Array.from({ length: limit }, (_, i) => i + 1).map((star) => (
          <span
            key={star}
            style={{
              cursor: 'pointer',
              color: star <= value ? 'gold' : 'gray',
              fontSize: '2em',
            }}
            onClick={() => setValue(star)}
          >
            <Star />
          </span>
        ))}
      </div>
    </div>
  );
};

export default StarRating;
