import React, { useState } from 'react'

const App = () => {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const response = await fetch("http://localhost:3001/users");
    const data = await response.json();
    console.log(data);
    setUsers(data.data); // data.data because API returns {success, count, data}
  }
  
  const addUser = async() =>{
    const name = document.getElementById('nm').value;
    const email = document.getElementById('em').value;
    const age = document.getElementById('age').value;
    const newUser = {name, email, age};

    const response = await fetch("http://localhost:3001/users",{
      method:'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newUser)  // Fixed: removed the extra wrapper
    });

    console.log(response.status);
    if(response.status === 201){
      alert('User added successfully');
      document.getElementById('nm').value = '';
      document.getElementById('em').value = '';
      document.getElementById('age').value = '';
      fetchUsers(); // Refresh the user list
    } else {
      alert('Failed to add user');
    }
  }  
  return (
    <>
      <button className='bg-black text-white px-2 py-1 rounded-lg' onClick={fetchUsers}>
        Fetch Users
      </button>
      <div>
        {users.length > 0 ? (
          users.map((user) => (
            <div key={user.id}>
              <h3>{user.name}</h3>
              <p>Email: {user.email}</p>
              <p>Age: {user.age}</p>
            </div>
          ))
        ) : (
          <p>No users fetched yet. Click the button!</p>
        )}
      </div>
      <hr />

      <div className="">
        Name: <input type="text" name="name" id="nm" className='border border-black rounded-md' required/> <br />
        Email: <input type="email" name="email" id="em" className='border border-black rounded-md' required/> <br />
        Age: <input type="number" name="age" id='age' className='border border-black rounded-md' required/> <br />
        <button className='bg-blue-500 text-white px-2 py-1 rounded-lg mt-2' onClick={addUser}>Add User</button>
      </div>
    </>
  )
}

export default App