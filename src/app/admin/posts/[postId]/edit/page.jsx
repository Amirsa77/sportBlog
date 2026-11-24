import EditPostForm from "@/app/components/admin/post/EditPostForm";
import { getCategories } from "@/app/libs/data/category";
import { getAdminPostForEdit } from "@/app/libs/data/post";

const page = async ({ params }) => {
  const { postId } = await params;

  const [post, categories] = await Promise.all([
    getAdminPostForEdit(postId),
    getCategories(),
  ]);

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-8">ویرایش پست</h1>

      <EditPostForm post={post} categories={categories} />
    </div>
  );
};

export default page;