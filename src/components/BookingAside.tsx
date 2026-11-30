import type { Experience } from "@/types/experience";
import FavoriteButton from "@/components/FavoriteButton";

interface BookingAsideProps {
  experience: Experience;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

const BookingAside = ({
  experience,
  isFavorite,
  onToggleFavorite,
}: BookingAsideProps) => (
  <aside className="h-fit rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:sticky lg:top-28">
    <p className="mb-4 text-2xl font-bold">Desde {experience.price} €</p>
    <FavoriteButton
      isFavorite={isFavorite}
      onToggle={onToggleFavorite}
      size="lg"
    />
  </aside>
);

export default BookingAside;
