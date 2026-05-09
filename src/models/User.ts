import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  role: string;
  isVerified: boolean;
  verificationToken?: string;
  reputationPoints: number;
  createdAt: Date;
}

const UserSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String }, // optional if using OAuth later, required for credentials
  role: { type: String, default: 'User', enum: ['User', 'Admin', 'Authority'] },
  isVerified: { type: Boolean, default: false },
  verificationToken: { type: String },
  reputationPoints: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.User || mongoose.model<IUser>("User", UserSchema);
