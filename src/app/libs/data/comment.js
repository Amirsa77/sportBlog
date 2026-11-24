"use server";

import { connectToDB } from "../db";
import Comment from "../models/Comment";

export const getCommentByPostId = async (postId) => {
  try {
    await connectToDB();

    const comments = await Comment.find({
      post: postId,
    })
      .sort({
        createdAt: -1,
      })
      .populate("author", "name")
      .lean();

    return comments.map((comment) => ({
      id: comment._id.toString(),
      content: comment.content,
      author: {
        id: comment.author._id.toString(),
        name: comment.author.name,
      },

      createdAt: comment.createdAt,
    }));
  } catch (err) {
    console.log("Label ->", err);
  }
};
