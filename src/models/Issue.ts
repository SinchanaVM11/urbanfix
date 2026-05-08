import mongoose, { Schema, Document } from "mongoose";

export interface IIssue extends Document {
  title: string;
  category: string;
  description: string;
  urgency: string;
  status: string;
  location: string;
  latitude: number;
  longitude: number;
  imageUrl?: string;
  votes: number;
  createdAt: Date;
}

const IssueSchema: Schema = new Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  description: { type: String, required: true },
  urgency: { type: String, required: true, enum: ['Low', 'Medium', 'High', 'Critical'] },
  status: { type: String, required: true, default: 'Pending', enum: ['Pending', 'In Progress', 'Resolved'] },
  location: { type: String, required: true },
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
  imageUrl: { type: String },
  votes: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Issue || mongoose.model<IIssue>("Issue", IssueSchema);
