"use server";

import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { connectToDB } from "../libs/db";
import Post from "../libs/models/Post";
import Comment from "../libs/models/Comment";
import { revalidatePath } from "next/cache";

export const createComment = async (state, formData) => {
  const session = await auth();

  if (!session) {
    return redirect("/login");
  }

  const postId = formData.get("postId");
  const content = formData.get("content");

  if (!postId || content.trim().length < 10) {
    return {
      success: false,
      message: "اطلاعات ارسالی کافی نمی‌باشند",
    };
  }

  try {
    await connectToDB();

    const post = await Post.findOne({
      _id: postId,
      status: "published",
    });

    if (!post) {
      return {
        success: false,
        message: "پست یافت نشد",
      };
    }

    await Comment.create({
      content: content.trim(),
      post: postId,
      author: session.user.id,
    });

    revalidatePath(`/blog/${postId}`);

    return {
      success: true,
      message: "کامنت با موفقیت ثبت شد",
    };
  } catch (err) {
    console.log("Error In createComment action ->", err.message);

    return {
      success: false,
      message: "مشکلی در ثبت کامنت رخ داد",
    };
  }
};
