import { useQuery } from "@tanstack/react-query";
import { fetchPosts } from "../Api/Api";

const Posts = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
    staleTime: 5000,
  });

  if (isLoading) return <div>loading. . . </div>;
  if (isError) return <div>Error fetching posts </div>;

  return (
    <div>
      {data.map((post) => (
        <ul key={post.id}>
          <li>{post.title}</li>
        </ul>
      ))}
    </div>
  );
};
export default Posts;
