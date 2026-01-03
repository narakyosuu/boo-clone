import { useEffect, useState } from "react";

export default function UniversesColumn() {
  const [universes, setUniverses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/universes")
      .then((res) => res.json())
      .then((data) => {
        setUniverses(data);
        setLoading(false);
      });
  }, []);

  return (
    <aside
      className="
        w-full
        lg:w-full
        bg-gray-900
        text-white
        rounded-xl
        p-4
        h-auto
        lg:h-full
        overflow-x-auto
        lg:overflow-y-auto
        scrollbar-hide
      "
    >
      <h2 className="text-lg font-semibold mb-4">Universes</h2>

      {loading && <p className="text-sm text-gray-400">Loading...</p>}

      <ul
        className="
          flex
          lg:flex-col
          gap-2
          whitespace-nowrap
        "
      >
        {universes.map((item, index) => (
          <li
            key={index}
            className="
              flex
              items-center
              justify-between
              gap-4
              bg-gray-800
              hover:bg-gray-700
              transition
              rounded-lg
              px-4
              py-2
              min-w-[160px]
              cursor-pointer
            "
          >
            {/* TAG */}
            <span className="text-xs">{item.tag}</span>

            {/* SOUL COUNT */}
            <span className="text-xs text-gray-400">{item.soul} souls</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
