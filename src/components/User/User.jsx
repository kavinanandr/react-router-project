import { useParams } from "react-router-dom";

function User() {
  const { userid } = useParams();
  return (
    <div className="bg-orange-500 py-5 text-center text-3xl text-black">
      User: {userid}
    </div>
  );
}

export default User;
