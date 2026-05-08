"use server";

import { connectToDatabase } from "@/lib/db";
import Issue from "@/models/Issue";
import { revalidatePath } from "next/cache";

// 1. Create a new issue
export async function createIssue(data: any) {
  try {
    await connectToDatabase();
    
    // Convert necessary strings to appropriate types if needed
    const issueData = {
      ...data,
      latitude: parseFloat(data.latitude || "0"),
      longitude: parseFloat(data.longitude || "0"),
    };

    const newIssue = await Issue.create(issueData);
    
    // Revalidate paths so the client UI updates immediately
    revalidatePath("/map");
    revalidatePath("/admin");
    revalidatePath("/dashboard");
    
    return { success: true, issue: JSON.parse(JSON.stringify(newIssue)) };
  } catch (error: any) {
    console.error("Error creating issue:", error);
    return { success: false, error: error.message };
  }
}

// 2. Get all issues
export async function getIssues() {
  try {
    await connectToDatabase();
    // Sort by most recent
    const issues = await Issue.find({}).sort({ createdAt: -1 });
    return { success: true, issues: JSON.parse(JSON.stringify(issues)) };
  } catch (error: any) {
    console.error("Error fetching issues:", error);
    return { success: false, issues: [] };
  }
}

// 3. Update Issue Status (for Admin Panel)
export async function updateIssueStatus(id: string, status: string) {
  try {
    await connectToDatabase();
    const updatedIssue = await Issue.findByIdAndUpdate(id, { status }, { new: true });
    
    revalidatePath("/map");
    revalidatePath("/admin");
    revalidatePath("/dashboard");
    
    return { success: true, issue: JSON.parse(JSON.stringify(updatedIssue)) };
  } catch (error: any) {
    console.error("Error updating issue status:", error);
    return { success: false, error: error.message };
  }
}

// 4. Upvote an Issue
export async function upvoteIssue(id: string) {
  try {
    await connectToDatabase();
    const updatedIssue = await Issue.findByIdAndUpdate(id, { $inc: { votes: 1 } }, { new: true });
    
    revalidatePath("/map");
    revalidatePath("/admin");
    
    return { success: true, issue: JSON.parse(JSON.stringify(updatedIssue)) };
  } catch (error: any) {
    console.error("Error upvoting issue:", error);
    return { success: false, error: error.message };
  }
}
