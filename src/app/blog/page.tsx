export default function BlogPage() {
  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-4">Blog Page</h1>
      <p className="mb-4">
        Welcome to the blog! Here you can read all the latest posts.
      </p>

      <article className="mb-6">
        <h2 className="text-2xl font-semibold">Post 1</h2>
        <p>This is the first post of the blog.</p>
      </article>

      <article className="mb-6">
        <h2 className="text-2xl font-semibold">Post 2</h2>
        <p>This is the second post of the blog.</p>
      </article>
    </div>
  );
}
