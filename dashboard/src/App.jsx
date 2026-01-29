// import { useState } from 'react';
// import { BrowserRouter, Routes, Route } from 'react-router';

// import SideBar from './Components/Sidebar';
// import Navbar from './Components/Navbar';
// import RealtimeOverview from './pages/RealtimeOverview';

// const App = () => {

//   const [sideBar, setSideBar] = useState(false);

//   return (
//     <>
//       <BrowserRouter>
//         <div className="min-h-screen bg-neutral-n200">
//           <div className="flex">
//             <SideBar sideBar={sideBar} setSideBar={setSideBar} />
//             <div className='flex-1'>
//               <Navbar />

//               <Routes>
//                 <Route path='/' element={<RealtimeOverview sideBar={sideBar} />} />

//                 {/*  */}
//                 <Route path='/realtime' element={<h1>realtime overview</h1>} />
//                 <Route path='/dataScraper' element={<h1>Data Scraper</h1>} />
//                 <Route path='/seo' element={<h1>seo Intelligence</h1>} />
//                 <Route path='/create' element={<h1>Create</h1>} />
//                 <Route path='/calendar' element={<h1>Calendar</h1>} />
//                 <Route path='/analyze' element={<h1>Analyze</h1>} />
//                 <Route path='/setting' element={<h1>Setting</h1>} />
//                 <Route path='/tutorials' element={<h1>Tutorials</h1>} />
//                 {/* 
//                  */}
//                 <Route path='*' element={<h1>page not found</h1>} />
//               </Routes>
//             </div>
//           </div>
//         </div>
//       </BrowserRouter>
//     </>
//   );
// };
// export default App;






import React, { useEffect, useState } from "react";

const App = () => {
  const tabs = [
    { id: "users", label: "Users" },
    { id: "posts", label: "Posts" },
    { id: "albums", label: "Albums" },
    { id: "todos", label: "Todos" },
  ];

  const [activeTab, setActiveTab] = useState("users");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  // API call on tab change
  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);

    let url = "";
    if (activeTab === "users") url = "https://jsonplaceholder.typicode.com/users";
    if (activeTab === "posts") url = "https://jsonplaceholder.typicode.com/posts";
    if (activeTab === "albums") url = "https://jsonplaceholder.typicode.com/albums";
    if (activeTab === "todos") url = "https://jsonplaceholder.typicode.com/todos";

    try {
      const res = await fetch(url);
      const result = await res.json();
      setData(result);
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  };

  return (
    <div className="p-6">
      {/* Tabs */}
      <div className="flex gap-6 border-b border-gray-300">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`pb-2 text-sm font-medium transition-all ${
              activeTab === tab.id
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Table Section */}
      <div className="mt-6">
        {loading ? (
          <p className="text-gray-500">Loading...</p>
        ) : data.length === 0 ? (
          <p>No data found</p>
        ) : (
          <table className="w-full border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                {Object.keys(data[0]).slice(0, 3).map((key) => (
                  <th key={key} className="border px-3 py-2 text-left">
                    {key}
                  </th>
                ))}
              </tr>
            </thead>
            <h1>hello world!</h1>

            <tbody>
              {data.slice(0, 6).map((item, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  {Object.keys(item).slice(0, 3).map((key) => (
                    <td key={key} className="border px-3 py-2">
                      {String(item[key])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default App;
