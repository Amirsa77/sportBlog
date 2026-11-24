"use client";

import React, { useState } from "react";
import { editPost } from "@/app/actions/post";
import { useRouter } from "next/navigation";

const EditPostForm = ({ post, categories }) => {
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: post.title,
    content: post.content,
    status: post.status,
    category: post.category,
    subCategory: post.subCategory,
  });

  const [loading, setLoading] = useState(false);

  const parentCategories = categories.filter(
    (category) => !category.parent
  );

  const subCategories = categories.filter(
    (category) => category.parent === formData.category
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "category" ? { subCategory: "" } : {}),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const selectedCategory = formData.subCategory || formData.category;

    const result = await editPost({
      postId: post.id,
      title: formData.title,
      content: formData.content,
      status: formData.status,
      category: selectedCategory,
    });

    setLoading(false);

    if (result.success) {
      alert(result.message);
      router.push("/admin/posts");
      router.refresh();
    } else {
      alert(result.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* عنوان */}
      <div>
        <label className="block mb-2">عنوان پست</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
          required
        />
      </div>

      {/* محتوا */}
      <div>
        <label className="block mb-2">محتوای پست</label>
        <textarea
          name="content"
          value={formData.content}
          onChange={handleChange}
          rows={12}
          className="w-full border rounded-lg p-3"
          required
        />
      </div>

      {/* دسته‌بندی اصلی */}
      <div>
        <label className="block mb-2">دسته‌بندی</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
          required
        >
          <option value="">انتخاب دسته‌بندی</option>
          {parentCategories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.title}
            </option>
          ))}
        </select>
      </div>

      {/* زیردسته */}
      {subCategories.length > 0 && (
        <div>
          <label className="block mb-2">زیردسته</label>
          <select
            name="subCategory"
            value={formData.subCategory}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          >
            <option value="">بدون زیردسته</option>
            {subCategories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.title}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* وضعیت انتشار */}
      <div>
        <label className="block mb-3">وضعیت</label>

        <label className="flex items-center gap-2 mb-2">
          <input
            type="radio"
            name="status"
            value="draft"
            checked={formData.status === "draft"}
            onChange={handleChange}
          />
          پیش‌نویس
        </label>

        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="status"
            value="published"
            checked={formData.status === "published"}
            onChange={handleChange}
          />
          منتشر شده
        </label>
      </div>

      {/* دکمه */}
      <button
        type="submit"
        disabled={loading}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg disabled:opacity-50"
      >
        {loading ? "در حال ذخیره..." : "ذخیره تغییرات"}
      </button>
    </form>
  );
};

export default EditPostForm;