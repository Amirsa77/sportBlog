import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";
import { getCategories } from "../libs/data/category";

const layout = async ({ children }) => {
  const categories = await getCategories();

  return (
    <>
      <Navbar categories={categories} />

      {children}

      <Footer />
    </>
  );
};

export default layout;
