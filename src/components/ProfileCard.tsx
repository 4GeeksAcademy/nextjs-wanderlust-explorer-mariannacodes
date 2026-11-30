"use client";

import Link from "next/link";
import { CATEGORIES } from "@/types/experience";
import { experiences } from "@/data/experiences";
import { mockUser } from "@/data/user";
import { useFavorites } from "@/hooks/useFavorites";

const ProfileCard = () => {
  const { favoriteIds } = useFavorites();
  const initials = mockUser.name.split(" ").map((part) => part[0]).join("");
  const saved = experiences.filter((item) => favoriteIds.includes(item.id));
  const categoryCounts = CATEGORIES.map((category) => ({
    category,
    count: saved.filter((item) => item.category === category).length,
  })).filter(({ count }) => count > 0);

  return (
    <section className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center gap-4 rounded-2xl border p-6">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-brand text-xl font-bold text-white">
          {initials}
        </div>
        <div>
          <h1 className="text-2xl font-bold">{mockUser.name}</h1>
          <p className="text-gray-500">{mockUser.username}</p>
        </div>
      </div>
      <div className="space-y-2 rounded-2xl border p-6">
        <p><span className="font-semibold">Ciudad:</span> {mockUser.homeCity}</p>
        <p><span className="font-semibold">Miembro desde:</span> {mockUser.memberSince}</p>
        <p className="text-gray-600">{mockUser.bio}</p>
      </div>
      <div className="space-y-4 rounded-2xl border p-6">
        <p className="text-3xl font-bold">{saved.length} favoritos guardados</p>
        {categoryCounts.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {categoryCounts.map(({ category, count }) => (
              <li className="rounded-full bg-brand-light px-3 py-1 text-sm text-brand" key={category}>
                {category}: {count}
              </li>
            ))}
          </ul>
        )}
        <Link className="inline-block font-semibold text-brand hover:underline" href="/favorites">
          Ver mis favoritos
        </Link>
      </div>
    </section>
  );
};

export default ProfileCard;
