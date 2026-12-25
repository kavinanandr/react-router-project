import { useEffect, useState } from "react";

export default function Github() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://api.github.com/users/kavinanandr")
      .then((res) => res.json())
      .then((res) => {
        console.log(res);
        setData(res);
      });
  }, []);
  return (
    <div className="m-4 bg-gray-600 p-4 text-center text-3xl text-white">
      Github followers: {data.followers}
      <img src={data.avatar_url} width="300"></img>
    </div>
  );
}
