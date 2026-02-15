import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";


export default function UserDetails() {
    const { id } = useParams();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);

        fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
        .then((res) => res.json())
        .then((data) => setUser(data))
        .finally(() => setLoading(false));

    }, [id]);

    if (loading) return <p className="loader">Loading...</p>;
    if (!user) return <p className="loader">No user</p>;

    return (

      <div className="details">
        <Link className="details__back" to="/users">Назад</Link>

        <h1 className="details__title">User Details</h1>
        <p className="details__row">ID: {user.id}</p>
        <p className="details__row">Name: {user.name}</p>
        <p className="details__row">Username: {user.username}</p>
        <p className="details__row">Email: {user.email}</p>
        <p className="details__row">Phone: {user.phone}</p>
        <p className="details__row">Website: {user.website}</p>
        <p className="details__row">Company: {user.company?.name}</p>
        <p className="details__row">City: {user.address?.city}</p>
      </div>
  );
}
