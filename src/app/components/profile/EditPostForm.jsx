"use client";

import { editPost } from "@/app/actions/post";
import { useRouter } from "next/navigation";
import { useState } from "react";

const EditPostForm = ({ post, categories = [] }) => {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: post.title,
    content: post.content,
    status: post.status,
    category: post.category,
    subCategory: post.subCategory || "",
  });

  const handleChange = (key, value) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const parentCategories = categories.filter((category) => !category.parent);

  const subCategories = categories.filter(
    (category) => category.parent === formData.category,
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    try {
      const selectedCategory = formData.subCategory || formData.category;

      if (!formData.title.trim()) {
        throw new Error("عنوان مقاله را وارد کنید");
      }

      if (!formData.content.trim()) {
        throw new Error("متن مقاله را وارد کنید");
      }

      if (!selectedCategory) {
        throw new Error("لطفاً یک دسته‌بندی انتخاب کنید");
      }

      if (!["draft", "published"].includes(formData.status)) {
        throw new Error("وضعیت مقاله نامعتبر است");
      }

      setLoading(true);

      const result = await editPost({
        postId: post.id,
        title: formData.title,
        content: formData.content,
        status: formData.status,
        category: selectedCategory,
      });

      if (!result.success) {
        throw new Error(result.message);
      }

      alert(result.message);
      router.push("/profile/posts");
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label
          htmlFor="title"
          className="mb-2 block text-sm font-medium text-zinc-300"
        >
          عنوان مقاله
        </label>

        <input
          minLength={8}
          id="title"
          type="text"
          value={formData.title}
          onChange={(e) => handleChange("title", e.target.value)}
          placeholder="مثلاً آشنایی با Server Components"
          className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-700 focus:border-violet-500/50"
          required
        />
      </div>

      <div>
        <label
          htmlFor="content"
          className="mb-2 block text-sm font-medium text-zinc-300"
        >
          محتوای مقاله
        </label>

        <textarea
          maxLength={10000}
          id="content"
          placeholder="محتوای مقاله را بنویس..."
          value={formData.content}
          onChange={(e) => handleChange("content", e.target.value)}
          rows={12}
          className="w-full resize-y rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm leading-7 text-white outline-none transition placeholder:text-zinc-700 focus:border-violet-500/50"
          required
        />
      </div>

      <div>
        <label
          htmlFor="parent-category"
          className="mb-2 block text-sm font-medium text-zinc-300"
        >
          دسته‌بندی
        </label>

        <select
          id="parent-category"
          value={formData.category}
          onChange={(e) => {
            handleChange("category", e.target.value);
            handleChange("subCategory", "");
          }}
          className="w-full rounded-xl border border-white/10 bg-[#18181b] px-4 py-3 text-sm text-white outline-none transition focus:border-violet-500/50"
          required
        >
          <option value="">انتخاب دسته‌بندی</option>

          {parentCategories.map((category) => (
            <option value={category.id} key={category.id}>
              {category.title}
            </option>
          ))}
        </select>
      </div>

      {formData.category && subCategories.length > 0 && (
        <div>
          <label
            htmlFor="sub-category"
            className="mb-2 block text-sm font-medium text-zinc-300"
          >
            زیر‌دسته
          </label>

          <select
            id="sub-category"
            value={formData.subCategory}
            onChange={(e) => handleChange("subCategory", e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#18181b] px-4 py-3 text-sm text-white outline-none transition focus:border-violet-500/50"
          >
            <option value="">بدون زیر‌دسته</option>

            {subCategories.map((category) => (
              <option value={category.id} key={category.id}>
                {category.title}
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <p className="mb-3 text-sm font-medium text-zinc-300">وضعیت مقاله</p>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="cursor-pointer">
            <input
              type="radio"
              name="status"
              value="draft"
              checked={formData.status === "draft"}
              onChange={(e) => handleChange("status", e.target.value)}
              className="peer sr-only"
            />

            <div className="rounded-xl border border-white/10 bg-black/20 p-4 transition peer-checked:border-violet-500/50 peer-checked:bg-violet-500/10">
              <p className="text-sm font-semibold text-white">پیش‌نویس</p>

              <p className="mt-1 text-xs leading-6 text-zinc-500">
                مقاله منتشر نمی‌شود و فقط خودت آن را می‌بینی.
              </p>
            </div>
          </label>

          <label className="cursor-pointer">
            <input
              type="radio"
              name="status"
              value="published"
              checked={formData.status === "published"}
              onChange={(e) => handleChange("status", e.target.value)}
              className="peer sr-only"
            />

            <div className="rounded-xl border border-white/10 bg-black/20 p-4 transition peer-checked:border-violet-500/50 peer-checked:bg-violet-500/10">
              <p className="text-sm font-semibold text-white">انتشار</p>

              <p className="mt-1 text-xs leading-6 text-zinc-500">
                مقاله بلافاصله در وبلاگ منتشر می‌شود.
              </p>
            </div>
          </label>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "در حال ویرایش ..." : "ویرایش پست"}
      </button>
    </form>
  );
};

export default EditPostForm;
