import axios from "axios";
import { useEffect, useState } from "react";
import ProfessorInformation from "../../ProfessorInformation";

export interface IGetUserList {
  _id: string;
  name: string;
  email: string;
  role: string;
  _v: number;
}

function AuthHomePage() {
  const [users, setUsers] = useState<IGetUserList[]>([]);

  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    if (!accessToken) {
      return;
    }

    function fetchdata() {
      axios
        .get("http://localhost:3000/users/list", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        })
        .then((response) => {
          const userList: IGetUserList[] = response?.data?.users || [];
          setUsers(userList);
        })
        .catch((error) => {});
    }

    fetchdata();
  }, []);
  return (
    <div>
      {users?.map((user, index) => {
        return (
          <ProfessorInformation
            email={user?.email}
            id={user?._id}
            name={user?.name}
            key={index}
          />
        );
      })}
    </div>
  );
}

export default AuthHomePage;
