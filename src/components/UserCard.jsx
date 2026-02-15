import { Link } from "react-router-dom";

export default function UserCard({ user }) {
  return (
    <div className="card">
      <p className="card__name">{user.name}</p>
      <p className="card__text">Username: {user.username}</p>
      <p className="card__text">Email: {user.email}</p>
      <p className="card__text">Phone: {user.phone}</p>

      <Link className="card__btn" to={`/users/${user.id}`}>
        Подробнее
      </Link>
    </div>
  );
}
