import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { blogs } from '../assets/data';
import CommentForm from '../components/CommentForm';
import BlogComments from '../components/BlogComments';
import BlogSidebar from '../components/BlogSidebar';
import Breadcrums from '../components/Breadcrums';

const SingleBlogs = () => {
  const { id } = useParams();
  const blog = blogs.find((b) => b.id.toString() === id);
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [...new Set(blogs.map((b) => b.category))];
  const recentPosts = [...blogs].slice(-5).reverse();

  const handleSearch = (e) => {
    e.preventDefault();
    const matchedBlog = blogs.find((b) =>
      b.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    if (matchedBlog) {
      navigate(`/blog/${matchedBlog.id}`);
    } else {
      alert('No matching blog found.');
    }
  };

  if (!blog) {
    return (
      <div className="text-center text-xl text-red-600 py-20 mt-28">
        Blog not found
      </div>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-6">
    <Breadcrums
      paths={[
        { name: "Blogs", link: "/blog" }
      ]}
      title={blog.title}
    />
      <div className="flex flex-col lg:flex-row gap-10">
        <div className="w-full lg:w-2/3">
          <article>
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full rounded-xl mb-6"
            />
            <h1 className="text-3xl font-bold mb-4">{blog.title}</h1>

            <div className="flex flex-wrap gap-6 text-sm text-gray-600 mb-6">
              <div className="flex items-center gap-2">
                <span>{blog.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <time>{blog.date}</time>
              </div>
              <div className="flex items-center gap-2">
                <span>{blog.Comments} Comments</span>
              </div>
            </div>

            <div className="prose max-w-none">
              <p>{blog.description}</p>
              <blockquote>
                <p>{blog.quote || 'Et vero doloremque tempore voluptatem ratione vel aut.'}</p>
              </blockquote>
              <h3>Sample Subheading</h3>
              <p>
                Officiis animi maxime nulla quo et harum eum quis a. Sit error
                autem qui minus est ut.
              </p>
              <img src={blog.image1} alt="" />
              <h3>Another Subheading</h3>
              <p>{blog.description1}</p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mt-10">
              <div className="flex items-center gap-2">
                <span className="font-medium">Category:</span>
                <span>{blog.category}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-medium">Tags:</span>
                <ul className="flex gap-2">
                  {blog.tags?.map((tag, idx) => (
                    <li key={idx}>
                      <a href="#" className="hover:underline">
                        {tag}
                      </a>
                    </li>
                  )) || <li>General</li>}
                </ul>
              </div>
            </div>
          </article>

          <BlogComments />
          <CommentForm />
        </div>

        <BlogSidebar
          blogs={blogs}
          recentPosts={recentPosts}
          categories={categories}
          onSearch={(query) => setSearchTerm(query)}
        />
      </div>
    </main>
  );
};

export default SingleBlogs;
