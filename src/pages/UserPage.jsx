import { useEffect, useState } from "react";
import UserCard from "../components/UserCard";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .finally(() => setLoading(false));
    
    
    
    }, []);




    if (loading) return <p className="loader">Loading...</p>;
    
    
    return (
    <div className="users">
        <h1 className="users__title">Users</h1>

        <div className="users__list">
            {users.map((u) => (
            <UserCard key={u.id} user={u} />
        ))}
        </div>
    </div>
  );
}