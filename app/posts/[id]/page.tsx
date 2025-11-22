import Link from "next/link";
export const getEachPostDetails = async (id: number) => {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`
  );
  const data = await response.json();
  return data;
};

const page = async ({ params }: any) => {
  const { id } = await params;

  const eachPost = await getEachPostDetails(id);
  return (
    <div className="flex flex-col items-start justify-center">
      <div className="max-w-7xl border border-red-200 p-3">
        <div className="flex flex-col items-center justify-center p-4">
          <h2 className="text-2xl font-bold">
            This is the post page of id : {id}
          </h2>
          <p className="text-sm">Post Title: {eachPost.title}</p>
          <p className="text-xl">The post body: {eachPost.body}</p>
        </div>
      </div>
      <Link
        href={"/"}
        className="bg-black text-white flex items-center justify-center w-[200px] h-[30px] p-4 rounded-xl mx-auto mt-3"
      >
        Back To Home
      </Link>
    </div>
  );
};

export default page;
