import Link from "next/link";

export const getAllPostsData = async () => {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=10"
  );
  const data = await response.json();
  return data;
};

const Home = async () => {
  const posts = await getAllPostsData();

  return (
    <div className="flex max-w-4xl min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="min-w-4xl grid grid-cols-2 space-x-3">
        {posts.map((each: any) => {
          return (
            <Link
              href={`/posts/${each.id}`}
              className="flex flex-col p-3 border border-red-300"
              key={each.id}
            >
              <div className="text-2xl font-bold text-amber-400">
                Post Title : {each.tile}
              </div>
              <div className="text-sm font-bold text-red-700">{each.body}</div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Home;
