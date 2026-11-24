"use server";

import mongoose from "mongoose";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { connectToDB } from "../libs/db";
import Category from "../libs/models/Category";
import Post from "../libs/models/Post";

export const createPost = async ({ title, content, status, category }) => {
  try {
    const session = await auth();

    if (!session) {
      return {
        success: false,
        message: "برای ایجاد پست ابتدا باید لاگین کنید",
      };
    }

    if (!title.trim() || !content.trim()) {
      return {
        success: false,
        message: "عنوان و محتوای پست الزامی می‌باشد",
      };
    }

    if (!["draft", "published"].includes(status)) {
      return {
        success: false,
        message: "وضعیت پست نامعتبر می‌باشد",
      };
    }

    if (!category) {
      return {
        success: false,
        message: "انتخاب دسته‌بندی الزامی می‌باشد",
      };
    }

    await connectToDB();

    const selectedCategory = await Category.findById(category);

    if (!selectedCategory) {
      return {
        success: false,
        message: "دسته‌بندی انتخاب‌شده معتبر نمی‌باشد",
      };
    }

    const post = await Post.create({
      title: title.trim(),
      content: content.trim(),
      author: session.user.id,
      category: selectedCategory._id,
      status,
      publishedAt: status === "published" ? new Date() : null,
    });

    return {
      success: true,
      message: "پست با موفقیت ایجاد شد",
    };
  } catch (err) {
    console.log(err);

    return {
      success: false,
      message: "مشکلی در ایجاد پست رخ داد",
    };
  }
};

export const deletePost = async (state, formData) => {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  const postId = formData.get("postId");

  if (!postId) {
    return {
      success: false,
      message: "شناسه پست الزامی می‌باشد",
    };
  }

  const isAdmin = session.user.role === "admin";

  try {
    await connectToDB();

    const post = await Post.findOne({
      _id: postId,
      ...(isAdmin ? {} : { author: session.user.id }),
    });

    if (!post) {
      return {
        success: false,
        message: "پست یافت نشد",
      };
    }

    await post.deleteOne();

    revalidatePath("/profile/posts");
    revalidatePath("/admin/posts");

    return {
      success: true,
      message: "پست با موفقیت حذف شد",
    };
  } catch (err) {
    return {
      success: true,
      message: "خطایی رخ داد",
    };
  }
};

export const editPost = async ({
  postId,
  title,
  content,
  status,
  category,
}) => {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  try {
    // اعتبارسنجی عنوان و محتوا
    if (
      typeof title !== "string" ||
      typeof content !== "string" ||
      title.trim().length < 8 ||
      !content.trim()
    ) {
      return {
        success: false,
        message: "عنوان باید حداقل ۸ کاراکتر و محتوا الزامی است",
      };
    }

    // اعتبارسنجی وضعیت
    if (!["draft", "published"].includes(status)) {
      return {
        success: false,
        message: "وضعیت پست نامعتبر می‌باشد",
      };
    }

    // اعتبارسنجی شناسه و دسته‌بندی
    if (
      !postId ||
      !mongoose.Types.ObjectId.isValid(postId) ||
      !category ||
      !mongoose.Types.ObjectId.isValid(category)
    ) {
      return {
        success: false,
        message: "شناسه پست یا دسته‌بندی نامعتبر می‌باشد",
      };
    }

    await connectToDB();

    // بررسی نقش کاربر
    const isAdmin = session.user.role === "admin";

    // پیدا کردن پست
    const post = await Post.findOne({
      _id: postId,
      ...(isAdmin ? {} : { author: session.user.id }),
    });

    if (!post) {
      return {
        success: false,
        message: "پست یافت نشد یا شما اجازه ویرایش آن را ندارید",
      };
    }

    // بررسی دسته‌بندی
    const selectedCategory = await Category.findById(category);

    if (!selectedCategory) {
      return {
        success: false,
        message: "دسته‌بندی انتخاب‌شده معتبر نمی‌باشد",
      };
    }

    // بروزرسانی اطلاعات
    post.title = title.trim();
    post.content = content.trim();
    post.category = selectedCategory._id;
    post.status = status;

    // مدیریت تاریخ انتشار
    if (status === "published") {
      post.publishedAt = post.publishedAt || new Date();
    } else {
      post.publishedAt = null;
    }

    await post.save();

    // بروزرسانی کش صفحات
    revalidatePath("/profile/posts");
    revalidatePath("/admin/posts");
    revalidatePath("/");

    return {
      success: true,
      message: "پست با موفقیت ویرایش شد",
    };
  } catch (err) {
    console.log(err);

    return {
      success: false,
      message: "مشکلی در ویرایش پست رخ داد",
    };
  }
};
