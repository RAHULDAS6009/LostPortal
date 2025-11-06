import { NextResponse } from "next/server";
import { connectMongo } from "@/lib/mongodb";
import { Item } from "@/models/Item";
import cloudinary from "@/models/cloudinary";

export const dynamic = "force-dynamic"; // ensures fresh data

// 🟢 GET all items
export async function GET() {
  await connectMongo();
  const items = await Item.find().sort({ createdAt: -1 });
  return NextResponse.json(items);
}

// 🟡 POST new item
export async function POST(req: Request) {
  try {
    await connectMongo();
    const formData = await req.formData();

    const name = formData.get("name") as string;
    const category = formData.get("category") as string;
    const location = formData.get("location") as string;
    const date = formData.get("date") as string;
    const description = formData.get("description") as string;
    const image = formData.get("image") as File | null;

    let imageUrl = "";

    if (image) {
      const arrayBuffer = await image.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      // Upload to Cloudinary
      imageUrl = await new Promise<string>((resolve, reject) => {
        const upload = cloudinary.uploader.upload_stream(
          { folder: "lost-portal" },
          (error, result) => {
            if (error || !result) return reject(error);
            resolve(result.secure_url);
          }
        );
        upload.end(buffer);
      });
    }

    const newItem = await Item.create({
      name,
      category,
      location,
      date,
      description,
      imageUrl,
    });

    return NextResponse.json(newItem, { status: 201 });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
