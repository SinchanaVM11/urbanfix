import mongoose, { Schema, Document } from "mongoose";

export interface IVote extends Document {
  userId: mongoose.Types.ObjectId;
  issueId: mongoose.Types.ObjectId;
  createdAt: Date;
}

const VoteSchema: Schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  issueId: { type: Schema.Types.ObjectId, ref: 'Issue', required: true },
  createdAt: { type: Date, default: Date.now },
});

// Ensure a user can only vote once per issue
VoteSchema.index({ userId: 1, issueId: 1 }, { unique: true });

export default mongoose.models.Vote || mongoose.model<IVote>("Vote", VoteSchema);
