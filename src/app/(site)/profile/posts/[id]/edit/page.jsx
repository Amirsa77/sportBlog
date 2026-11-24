import EditPostForm from "@/app/components/profile/EditPostForm";
import { getCategories } from "@/app/libs/data/category";
import { getPostForEdit } from "@/app/libs/data/post";

const page = async ({ params }) => {
  const { id } = await params;

  const [post, categories] = await Promise.all([
    getPostForEdit(id),
    getCategories(),
  ]);

  return (
    <div>
      <h1>ویرایش پست</h1>

      <EditPostForm post={post} categories={categories} />
    </div>
  );
};

export default page;