import React from "react";
const Navbar = () => {
  const navbar = [
    { name: "Home", path: "#" },
   
    {name:"About", path:"#"},
    {name:"Services", path:"#"},
    {name:"Features", path:"#"},
    
  ];

  return (
    <nav className="bg-white-400 text-black px-6 py-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">TECHINAL BATCH</h1>

        <ul className="hidden space-x-6 font-medium md:flex">
          {navbar.map((item) =>(
            
           <li key={item.name}>
            <a href={item.path} className="hover:text-red-600 transition-colors duration-200">{item.name}</a>
            </li>
          ))}
        </ul>
        <button className="rounded-full px-4 bg-white text-black font-semibold hover:text-white hover:bg-red-600"> Contact Us</button>

         <button
        onClick={() => setIsOpen(!isOpen)}
       
      >
        
      </button>
      </div>
    </nav>
  );
};

export default Navbar;