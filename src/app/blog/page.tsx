import SingleBlog from "@/components/Blog/SingleBlog";
import Breadcrumb from "@/components/Common/Breadcrumb";
import { fetchRSSFeed } from "@/lib/rss-feed";
import { generateMetadata as genMeta } from "@/components/SEO/MetaTags";
import { Metadata } from "next";

export const metadata: Metadata = genMeta({
  title: "Las Vegas Real Estate Market Insights",
  description:
    "Las Vegas housing market updates, new construction tips, and homebuyer guidance from exclusive buyer agents.",
  canonical: "/blog",
  keywords: [
    "Las Vegas real estate market",
    "housing market trends",
    "homebuyer tips",
    "Las Vegas market insights",
  ],
});

const Blog = async () => {
  const rssBlogs = await fetchRSSFeed();

  return (
    <>
      <Breadcrumb
        pageName="Market Insights"
        description="Stay informed with the latest real estate market news, buying tips, and market trends to help you make informed decisions."
        path="blog"
      />

      <section className="pt-[120px] pb-[120px]">
        <div className="container">
          {rssBlogs.length > 0 ? (
            <>
              <div className="-mx-4 flex flex-wrap justify-center">
                {rssBlogs.map((blog) => (
                  <div
                    key={blog.id}
                    className="w-full px-4 md:w-2/3 lg:w-1/2 xl:w-1/3"
                  >
                    <SingleBlog blog={blog} />
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center text-body-color dark:text-body-color-dark">
              <p className="text-lg mb-4">
                New local market updates are coming soon.
              </p>
              <p className="text-sm">
                Have a question about buying in Henderson now?{" "}
                <a href="/contact" className="text-primary hover:underline">
                  Reach out here
                </a>
                .
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Blog;
