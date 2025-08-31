import useFetch from "../hooks/useFetch";

function UserList() {
  const { data, loading } = useFetch(
    "http://jsonplaceholder.typicode.com/users"
  );

  if (loading) return <p>Loading..</p>;

  return (
    <div>
      <h2>User List</h2>
      <ul>
        {data.map((user) => (
          <li key={user.id}>
            {user.name} -- {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
