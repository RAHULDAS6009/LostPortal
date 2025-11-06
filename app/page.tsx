import Link from "next/link";
import { IItem } from "@/models/Item";

async function getItems(): Promise<IItem[]> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/items`,
    { cache: "no-store" }
  );
  return res.json();
}

export default async function Home() {
  const items = await getItems();

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Lost & Found Items</h1>
        <Link
          href="/add"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg shadow transition-all duration-200"
        >
          Found an item?
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {items.map((item) => (
          <div
            key={item._id}
            className="border rounded-lg p-4 shadow-sm hover:shadow-md transition"
          >
            {item.imageUrl && (
              <img
                src={item.imageUrl}
                alt={item.name}
                className="h-40 w-full object-cover mb-2 rounded"
              />
            )}
            <h3 className="font-semibold text-lg">{item.name}</h3>
            <p className="text-sm text-gray-700">
              {item.category} — {item.location}
            </p>
            <p className="text-sm text-gray-600">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
