import {
  QueryClient,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { useState } from "react";

const CreatePost = () => {
  const [title, setTitle] = useState("");

  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: CreatePost,
    onSuccess: () => {
      queryClient.invalidateQueries();
    },
  });

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <div>
      <form className="flex flex-col max-w-[200px] mb-[100px]">
        <label htmlFor="title"> provide Name:</label>
        <input
          type="text"
          placeholder="Please provide post name"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />

        <button onClick={handleSubmit}></button>
      </form>
    </div>
  );
};

export default CreatePost;
