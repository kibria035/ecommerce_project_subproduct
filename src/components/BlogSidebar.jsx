import React, { useState, useEffect } from 'react';
import { FaSearch } from 'react-icons/fa';

const BlogSidebar = ({ blogs, recentPosts, categories, tags, onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(debouncedSearchTerm);
  };

  return (
    <aside className="w-full lg:w-1/3">
 
      <div className="space-y-10">
        {/* Search Widget */}
        <div className="bg-white p-6 rounded-md shadow">
          <h3 className="text-xl font-semibold mb-4">Search</h3>
          <form className="flex items-center gap-2" onSubmit={handleSearch}>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={searchTerm ? `Search for "${searchTerm}"` : 'Search...'}
              className="flex-1 border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="text-white bg-blue-600 hover:bg-blue-700 p-2 rounded-md"
            >
              <FaSearch />
            </button>
          </form>
        </div>

        {/* Categories Widget */}
        <div className="bg-white p-6 rounded-md shadow">
          <h3 className="text-xl font-semibold mb-4">Categories</h3>
          <ul className="space-y-2 text-gray-700">
            {categories?.map((category) => {
              const count = blogs.filter((b) => b.category === category).length;
              return (
                <li key={category}>
                  <a href={`/category/${category}`} className="flex justify-between hover:underline">
                    <span>{category}</span> <span>({count})</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Recent Posts Widget */}
        <div className="bg-white p-6 rounded-md shadow">
          <h3 className="text-xl font-semibold mb-4">Recent Posts</h3>
          <div className="space-y-4">
            {recentPosts?.map((post) => (
              <div key={post.id} className="flex gap-4">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-16 h-16 object-cover rounded-md"
                />
                <div>
                  <h4 className="text-sm font-medium">
                    <a href={`/blog/${post.id}`} className="hover:underline">
                      {post.title}
                    </a>
                  </h4>
                  <time className="text-xs text-gray-500">
                    {new Date(post.date).toLocaleDateString('en-US')}
                  </time>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tags Widget */}
        <div className="bg-white p-6 rounded-md shadow">
          <h3 className="text-xl font-semibold mb-4">Tags</h3>
          <ul className="flex flex-wrap gap-2 text-sm">
            {tags?.map((tag) => (
              <li key={tag}>
                <a
                  href={`/tag/${tag}`}
                  className="inline-block px-3 py-1 bg-gray-100 hover:bg-blue-100 text-gray-700 rounded-md"
                >
                  {tag}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
};

export default BlogSidebar;
