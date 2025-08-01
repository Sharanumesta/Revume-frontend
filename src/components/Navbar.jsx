const Navbar = () => {
  return (
    <nav className="w-full h-20 bg-blue-100">
      <div className="flex items-center justify-between max-w-screen-xl mx-auto w-full h-full px-8">
        {/* Logo */}
        <div className="text-xl font-bold">Revume</div>
        <div className="flex space-x-10">
          {/* Navigation links */}
          <ul className="font-medium space-x-10 hidden md:flex ">
            <li><a href="#">Home</a></li>
            <li><a href="#">Features</a></li>
            <li><a href="#">Feedback</a></li>
          </ul>
          <button className="">Upload Resume</button>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
