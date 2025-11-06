import { Schema, model, models } from "mongoose";

export interface IItem {
  _id: any;
  name: string;
  category: string;
  location: string;
  date: string;
  description: string;
  imageUrl: string;
}

const ItemSchema = new Schema<IItem>(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    location: { type: String, required: true },
    date: { type: String, required: true },
    description: { type: String },
    imageUrl: { type: String },
  },
  { timestamps: true }
);

export const Item = models.Item || model<IItem>("Item", ItemSchema);
