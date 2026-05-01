import React from 'react';

const Navbar = () => {
    const links=[
        {
            title:"Home",
            link:"/"
        },
        {
            title:"About Us",
            link:"/about-us"
        },
        {
            title:"All Books",
            link:"/all-books"
        },
        {
            title:"Cart",
            link:"/cart"
        },
        {
            title:"Profile",
            link:"/profile"
        },
    ]
  return (
    <div className="flex bg-zinc-800 text-white px-8 py-4 items-center justify-between">
        <div className="flex items-center">
            <img src='https://cdn-icons-png.flaticon.com/128/10433/10433049.png' className="h-10 me-4" alt="logo"/>
            <h1 className="text-2xl font-bold ">BookHeaven</h1>
        </div>
        <div className="flex items-center gap-4 cursor-pointer">
            <div className="flex  gap-4">
                {links.map((items,i)=>(
                    <div className="hover:text-blue-600 transition-all duration-300" key={i}>{items.title}{" "}</div>
                ))}
            </div>
            <div className="flex gap-4">
            <button className="px-4 py-2 border rounded  border-blue-500 hover:bg-white hover:text-zinc-800">SignIn</button>
            <button className="px-4 py-2 border rounded bg-white text-zinc-800 hover:bg-blue-600 hover:text-zinc-800">SignUp</button>
        </div>
        </div>
       

    </div>
  );
}

export default Navbar;
