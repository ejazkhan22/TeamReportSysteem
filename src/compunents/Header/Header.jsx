import React from 'react';

const Header = ({ data, changeuser }) => {
  
  const logout = () => {
    localStorage.setItem('loggedInUser', '');
    changeuser('');
  };

  // Use optional chaining safely
  const username = data?.firstName || 'Umar';

  return (
    <div className='flex items-end justify-between'>
      <h1 className='text-2xl font-semibold text-white'>
        Hello <br />
        <span className='text-3xl font-semibold'>{username}</span>
      </h1>
      <button
        onClick={logout}
        className='bg-red-400 text-white px-5 py-2 rounded-ee-none text-lg font-medium'
      >
        Log out
      </button>
    </div>
  );
};

export default Header;
