interface FavoriteButtonProps {
  isFavorite: boolean;
  onToggle: () => void;
  size?: "sm" | "lg";
}

const FavoriteButton = ({
  isFavorite,
  onToggle,
  size = "sm",
}: FavoriteButtonProps) => (
  <button
    aria-label={isFavorite ? "Quitar de favoritos" : "Añadir a favoritos"}
    aria-pressed={isFavorite}
    className={`flex items-center justify-center gap-2 rounded-full bg-white/90 shadow ${
      size === "lg" ? "px-5 py-3" : "h-10 w-10"
    }`}
    onClick={onToggle}
    type="button"
  >
    <span aria-hidden="true">{isFavorite ? "❤️" : "🤍"}</span>
    {size === "lg" && <span>{isFavorite ? "Guardado" : "Guardar"}</span>}
  </button>
);

export default FavoriteButton;
