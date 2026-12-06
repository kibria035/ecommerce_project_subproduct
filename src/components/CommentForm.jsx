import React, { useState } from 'react';

const CommentForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    website: '',
    comment: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Submitted Comment:', formData);
  };

  return (
    <section id="comment-form" className="py-12">
      <div className="max-w-4xl mx-auto px-4">
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
          <h4 className="text-2xl font-semibold mb-2">Post Comment</h4>
          <p className="text-gray-600 mb-6 text-sm">
            Your email address will not be published. Required fields are marked *
          </p>

          {/* Name & Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <input
                name="name"
                type="text"
                required
                placeholder="Your Name*"
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <input
                name="email"
                type="email"
                required
                placeholder="Your Email*"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Website */}
          <div className="mb-6">
            <input
              name="website"
              type="text"
              placeholder="Your Website"
              value={formData.website}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Comment */}
          <div className="mb-6">
            <textarea
              name="comment"
              required
              placeholder="Your Comment*"
              rows="5"
              value={formData.comment}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Submit */}
          <div className="text-center">
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition duration-300"
            >
              Post Comment
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default CommentForm;
