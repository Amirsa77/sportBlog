"use server";

import { revalidatePath } from "next/cache";
import { connectToDB } from "../libs/db";
import User from "../libs/models/User";
import { requireAdmin } from "../libs/utils/auth";

export const deleteUser = async (formData) => {
  try {
    await requireAdmin();

    const userId = formData.get("userId");

    if (!userId) {
      throw new Error("ارسال شناسه کاربر الزامی می‌باشد");
    }

    await connectToDB();

    await User.findOneAndUpdate(
      {
        _id: userId,
        isDeleted: false,
      },
      {
        $set: {
          isDeleted: true,
          deletedAt: new Date(),
        },
      },
    );

    revalidatePath("/admin/users");
  } catch (err) {
    console.log(err.message);
  }
};
