import React from "react";

const Loader = () => (
  <div className="text-center mt-10">
    <div className="animate-spin inline-block w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full"></div>
    <p className="mt-2">Loading users...</p>
  </div>
);

export default Loader;
