import { useLoaderData } from "react-router";

export default function Github() {
  const data = useLoaderData();

  return (
    <div className="m-4 bg-gray-600 p-4 text-center text-3xl text-white">
      Github followers: {data.followers}
      <img src={data.avatar_url} width="300" alt="github profile image"></img>
    </div>
  );
}

export const githubInfoLoader = async () => {
  const res = await fetch("https://api.github.com/users/kavinanandr");
  return res.json();
};
