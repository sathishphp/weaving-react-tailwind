/*With Infinite Scroll */
/*import React, { useEffect, useState } from "react";
import CRUDTable, { Column } from "./CRUDTable";

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

function User() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => setPosts(data));
  }, []);

  const columns: Column<Post>[] = [
    { key: "id", label: "ID" },
    { key: "title", label: "Title" },
    { key: "body", label: "Body" },
  ];

  return (
    <div className="container mx-auto">
      <CRUDTable<Post> data={posts} columns={columns} batchSize={15} />
    </div>
  );
}

export default User;*/

/* Without Infinite scroll. With Pagination */
import React, { useEffect, useState } from "react";
import GenericCrudTable, { Column } from "./GenericCrudTable";
import StatusToggle from "./StatusToggle";

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  city: string;
}

function Users() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  const columns: Column<User>[] = [
    { key: "id", label: "ID", title: "ID" },
    { key: "name", label: "Name", title: "Name" },
    { key: "email", label: "Email", title: "Email" },
    { key: "phone", label: "Phone", title: "Phone" },
    {
      key: "city",
      label: "City",
      title: "City" /* 
      render: (row: User) => (
        <StatusToggle
          defaultStatus={row.flag}
          onChange={(status) => handleStatusChange(row)}
        />
      ), */,
    },
  ];

  const handleEdit = (user: User) => {
    alert(`Edit user: ${user.name}`);
  };

  const handleDelete = (user: User) => {
    console.log(`Delete user with ID: ${user.id}`);
  };

  const handleStatusChange = (row: User) => {
    console.log(`Status changed for user with ID: ${row.id}`);
  };

  return (
    <div className="container mx-auto">
      {users.length === 0 ? (
        <p>Loading users...</p>
      ) : (
        <GenericCrudTable<User>
          data={users}
          columns={columns}
          hasFlag={true}
          itemsPerPage={5}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
        />
      )}
    </div>
  );
}

export default Users;
