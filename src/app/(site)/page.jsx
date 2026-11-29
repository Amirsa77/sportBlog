
import Link from "next/link";
import { getPublishedPosts } from "@/app/libs/data/post";

const formatDate = (date) => {
  if (!date) return "تاریخ نامشخص";

  return new Date(date).toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const getCategoryHref = (category) => {
  if (!category) return "/blog";

  return category.parent
    ? `/category/${category.parent.slug}/${category.slug}`
    : `/category/${category.slug}`;
};

const Home = async () => {
  const posts = await getPublishedPosts();

  const featuredPost = posts[0];
  const latestPosts = posts.slice(1, 7);

  const categories = [
    ...new Map(
      posts
        .filter((post) => post.category)
        .map((post) => [
          post.category._id.toString(),
          post.category,
        ])
    ).values(),
  ].slice(0, 6);

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#080e1c] text-white"
    >
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-red-600/10 blur-[120px]" />
        <div className="absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-1 w-10 rounded-full bg-red-500" />
            <span className="text-sm font-bold tracking-wider text-red-400">
              آخرین اخبار ورزشی
            </span>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h1 className="max-w-2xl text-4xl font-black leading-[1.7] sm:text-5xl lg:text-6xl">
                نبض ورزش،
                <span className="text-red-500"> همیشه </span>
                همراه شما
              </h1>

              <p className="mt-6 max-w-xl text-base leading-9 text-slate-400">
                تازه‌ترین اخبار، گزارش‌ها و اتفاقات دنیای ورزش
                ایران و جهان را در یک نگاه دنبال کنید.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/blog"
                  className="rounded-xl bg-red-600 px-7 py-3.5 text-sm font-bold transition hover:bg-red-500"
                >
                  مشاهده آخرین اخبار
                </Link>

                <Link
                  href="#latest-news"
                  className="rounded-xl border border-white/15 px-7 py-3.5 text-sm font-bold text-slate-300 transition hover:border-red-500 hover:text-white"
                >
                  اخبار جدید
                </Link>
              </div>

              <div className="mt-12 flex gap-8 border-t border-white/10 pt-7">
                <div>
                  <p className="text-2xl font-black text-white">
                    {posts.length.toLocaleString("fa-IR")}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    خبر منتشرشده
                  </p>
                </div>

                <div>
                  <p className="text-2xl font-black text-white">
                    {categories.length.toLocaleString("fa-IR")}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    دسته خبری فعال در اخبار
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-red-600/20 to-blue-600/10 blur-2xl" />

              <div className="relative flex min-h-[330px] flex-col justify-between overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#17243d] via-[#101a30] to-[#270e1a] p-8 sm:min-h-[410px] sm:p-10">
                <div className="absolute -left-10 -top-12 text-[190px] opacity-[0.06]">
                  ⚽
                </div>

                <div className="relative flex items-center justify-between">
                  <span className="rounded-full bg-red-500/15 px-4 py-2 text-xs font-bold text-red-400">
                    SPORT NEWS
                  </span>
                  <span className="text-4xl">🏆</span>
                </div>

                <div className="relative">
                  <p className="mb-3 text-sm font-bold text-red-400">
                    دنیای ورزش در یک نگاه
                  </p>
                  <h2 className="max-w-md text-3xl font-black leading-relaxed sm:text-4xl">
                    هر لحظه، یک اتفاق تازه در دنیای ورزش
                  </h2>
                  <p className="mt-4 max-w-sm text-sm leading-8 text-slate-400">
                    اخبار مهم و جذاب ورزشی را از دست ندهید.
                  </p>
                </div>

                <div className="relative flex items-center gap-2 text-sm text-slate-400">
                  <span className="h-2 w-2 rounded-full bg-red-500" />
                  همراه همیشگی علاقه‌مندان ورزش
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured News */}
      {featuredPost && (
        <section className="mx-auto max-w-7xl px-5 pt-16 sm:px-8">
          <div className="mb-7 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="h-7 w-1 rounded-full bg-red-500" />
              <h2 className="text-xl font-black">خبر منتخب</h2>
            </div>

            <span className="text-xs text-slate-500">
              مهم‌ترین خبر منتشرشده
            </span>
          </div>

          <article className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#111b2e] transition hover:border-red-500/40">
            <div className="grid lg:grid-cols-2">
              <div className="flex min-h-[300px] flex-col justify-center p-7 sm:p-10 lg:p-12">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold">
                    خبر ویژه
                  </span>

                  {featuredPost.category && (
                    <Link
                      href={getCategoryHref(featuredPost.category)}
                      className="text-xs text-red-400 hover:text-red-300"
                    >
                      {featuredPost.category.title}
                    </Link>
                  )}
                </div>

                <Link href={`/blog/${featuredPost.id}`}>
                  <h2 className="mt-6 text-2xl font-black leading-[1.9] transition group-hover:text-red-400 sm:text-3xl">
                    {featuredPost.title}
                  </h2>
                </Link>

                <p className="mt-4 line-clamp-3 text-sm leading-8 text-slate-400">
                  {featuredPost.content}
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <span className="text-xs text-slate-500">
                    {featuredPost.author.name}
                    {" · "}
                    {formatDate(featuredPost.publishedAt)}
                  </span>

                  <Link
                    href={`/blog/${featuredPost.id}`}
                    className="text-sm font-bold text-red-400 transition hover:text-red-300"
                  >
                    ادامه خبر ←
                  </Link>
                </div>
              </div>

              <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden bg-gradient-to-br from-red-950 via-[#17243d] to-[#0b1425] lg:min-h-full">
                <div className="absolute h-64 w-64 rounded-full border border-white/10" />
                <div className="absolute h-48 w-48 rounded-full border border-white/10" />
                <div className="absolute h-32 w-32 rounded-full border border-white/10" />

                <span className="relative text-8xl drop-shadow-2xl transition duration-500 group-hover:scale-110 sm:text-9xl">
                  ⚽
                </span>

                <span className="absolute bottom-5 left-6 text-xs font-bold tracking-[0.3em] text-white/30">
                  BREAKING SPORTS
                </span>
              </div>
            </div>
          </article>
        </section>
      )}

      {/* Categories */}
      {categories.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pt-16 sm:px-8">
          <div className="mb-7 flex items-center gap-3">
            <span className="h-7 w-1 rounded-full bg-red-500" />
            <h2 className="text-xl font-black">دسته‌بندی اخبار</h2>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((category) => (
              <Link
                key={category._id.toString()}
                href={getCategoryHref(category)}
                className="rounded-2xl border border-white/10 bg-[#111b2e] p-5 text-center transition hover:-translate-y-1 hover:border-red-500/50 hover:bg-[#18243a]"
              >
                <span className="mb-3 block text-2xl">🏅</span>
                <span className="text-sm font-bold text-slate-200">
                  {category.title}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Latest News */}
      <section
        id="latest-news"
        className="mx-auto max-w-7xl px-5 py-16 sm:px-8"
      >
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="h-7 w-1 rounded-full bg-red-500" />
            <h2 className="text-xl font-black">آخرین اخبار</h2>
          </div>

          <Link
            href="/blog"
            className="text-xs font-bold text-red-400 transition hover:text-red-300"
          >
            همه اخبار ←
          </Link>
        </div>

        {posts.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-white/15 bg-[#111b2e] px-6 py-20 text-center">
            <span className="text-5xl">📰</span>
            <h3 className="mt-5 text-lg font-bold">
              هنوز خبری منتشر نشده است
            </h3>
            <p className="mt-3 text-sm text-slate-500">
              به‌زودی تازه‌ترین اخبار ورزشی در این بخش قرار می‌گیرند.
            </p>
          </div>
        ) : latestPosts.length === 0 ? (
          <p className="rounded-2xl bg-[#111b2e] p-8 text-center text-sm text-slate-400">
            برای نمایش اخبار بیشتر، مطالب جدیدی منتشر کنید.
          </p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {latestPosts.map((post, index) => (
              <article
                key={post.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111b2e] transition duration-300 hover:-translate-y-1 hover:border-red-500/40"
              >
                <div className="relative flex h-36 items-center justify-center overflow-hidden bg-gradient-to-br from-[#1b2942] to-[#30121e]">
                  <span className="text-5xl opacity-70 transition duration-500 group-hover:scale-125">
                    ⚽
                  </span>

                  <span className="absolute right-4 top-4 rounded-lg bg-black/30 px-3 py-1 text-xs font-bold text-slate-300">
                    خبر {index + 2}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  {post.category && (
                    <Link
                      href={getCategoryHref(post.category)}
                      className="mb-3 w-fit text-xs font-bold text-red-400 hover:text-red-300"
                    >
                      {post.category.title}
                    </Link>
                  )}

                  <Link href={`/blog/${post.id}`}>
                    <h3 className="line-clamp-2 text-lg font-black leading-8 transition group-hover:text-red-400">
                      {post.title}
                    </h3>
                  </Link>

                  <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-400">
                    {post.content}
                  </p>

                  <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-4 mt-5">
                    <span className="text-xs text-slate-500">
                      {formatDate(post.publishedAt)}
                    </span>

                    <Link
                      href={`/blog/${post.id}`}
                      className="text-xs font-bold text-red-400 hover:text-red-300"
                    >
                      مطالعه خبر ←
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Bottom Banner */}
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-red-500/20 bg-gradient-to-l from-red-950/60 to-[#111b2e] p-8 text-center sm:flex-row sm:text-right">
          <div>
            <h2 className="text-xl font-black">
              همیشه از دنیای ورزش باخبر باش
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-400">
              تازه‌ترین اخبار ورزشی را در وبلاگ ما دنبال کن.
            </p>
          </div>

          <Link
            href="/blog"
            className="shrink-0 rounded-xl bg-red-600 px-7 py-3.5 text-sm font-bold transition hover:bg-red-500"
          >
            مشاهده همه اخبار
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Home;
