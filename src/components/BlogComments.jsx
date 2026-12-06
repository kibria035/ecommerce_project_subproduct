import React from 'react';
import testimonials1 from "../assets/testimonials/testimonials-1.jpg"
import testimonials2 from "../assets/testimonials/testimonials-2.jpg"
import testimonials3 from "../assets/testimonials/testimonials-3.jpg"
import testimonials4 from "../assets/testimonials/testimonials-4.jpg"
import testimonials5 from "../assets/testimonials/testimonials-5.jpg"
import testimonials6 from "../assets/testimonials/testimonials-6.jpg"




const comments = [
  {
    id: 1,
    name: 'Georgia Reader',
    avatar: testimonials1,
    date: '01 Jan, 2022',
    text: `Et rerum totam nisi. Molestiae vel quam dolorum vel voluptatem et et. Est ad aut sapiente quis molestiae est qui cum soluta.
    Vero aut rerum vel. Rerum quos laboriosam placeat ex qui. Sint qui facilis et.`,
    replies: [],
  },
  {
    id: 2,
    name: 'Aron Alvarado',
    avatar: testimonials2,
    date: '01 Jan, 2022',
    text: 'Ipsam tempora sequi voluptatem quis sapiente non. Autem itaque eveniet saepe. Officiis illo ut beatae.',
    replies: [
      {
        id: 3,
        name: 'Lynda Small',
        avatar: testimonials3,
        date: '01 Jan, 2022',
        text: `Enim ipsa eum fugiat fuga repellat. Commodi quo quo dicta. Est ullam aspernatur ut vitae quia mollitia id non. Qui ad quas nostrum rerum sed necessitatibus aut est. Eum officiis sed repellat maxime vero nisi natus. Amet nesciunt nesciunt qui illum omnis est et dolor recusandae.
        Recusandae sit ad aut impedit et. Ipsa labore dolor impedit et natus in porro aut. Magnam qui cum. Illo similique occaecati nihil modi eligendi. Pariatur distinctio labore omnis incidunt et illum. Expedita et dignissimos distinctio laborum minima fugiat.
        Libero corporis qui. Nam illo odio beatae enim ducimus. Harum reiciendis error dolorum non autem quisquam vero rerum neque.`,
        replies: [
          {
            id: 4,
            name: 'Sianna Ramsay',
            avatar: testimonials4,
            date: '01 Jan, 2022',
            text:
              'Et dignissimos impedit nulla et quo distinctio ex nemo. Omnis quia dolores cupiditate et. Ut unde qui eligendi sapiente omnis ullam. Placeat porro est commodi est officiis voluptas repellat quisquam possimus. Perferendis id consectetur necessitatibus.',
            replies: [],
          },
        ],
      },
    ],
  },
  {
    id: 5,
    name: 'Nolan Davidson',
    avatar: testimonials5,
    date: '01 Jan, 2022',
    text: `Distinctio nesciunt rerum reprehenderit sed. Iste omnis eius repellendus quia nihil ut accusantium tempore. Nesciunt expedita id dolor exercitationem aspernatur aut quam ut. Voluptatem est accusamus iste at.
    Non aut et et esse qui sit modi neque. Exercitationem et eos aspernatur. Ea est consequuntur officia beatae ea aut eos soluta. Non qui dolorum voluptatibus et optio veniam. Quam officia sit nostrum dolorem.`,
    replies: [],
  },
  {
    id: 6,
    name: 'Kay Duggan',
    avatar:testimonials6,
    date: '01 Jan, 2022',
    text:
      'Dolorem atque aut. Omnis doloremque blanditiis quia eum porro quis ut velit tempore. Cumque sed quia ut maxime. Est ad aut cum. Ut exercitationem non in fugiat.',
    replies: [],
  },
];

const Comment = ({ comment, level = 0 }) => (
  <div className={`mt-6 ${level > 0 ? 'ml-8 border-l pl-4' : ''}`}>
    <div className="flex gap-4">
      <img
        src={comment.avatar}
        alt={comment.name}
        className="w-12 h-12 rounded-full object-cover"
      />
      <div>
        <h5 className="text-base font-semibold flex items-center gap-2">
          <a href="#" className="hover:underline">{comment.name}</a>
          <a href="#" className="text-blue-600 text-sm hover:underline flex items-center">
            <i className="bi bi-reply-fill mr-1"></i> Reply
          </a>
        </h5>
        <time className="block text-xs text-gray-500 mb-2">{comment.date}</time>
        <p className="text-gray-700 text-sm whitespace-pre-line">{comment.text}</p>
      </div>
    </div>

    {/* Replies */}
    {comment.replies && comment.replies.length > 0 && (
      <div className="mt-4 space-y-4">
        {comment.replies.map((reply) => (
          <Comment key={reply.id} comment={reply} level={level + 1} />
        ))}
      </div>
    )}
  </div>
);

const BlogComments = () => {
  return (
    <section id="blog-comments" className="py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h4 className="text-2xl font-semibold mb-8">
          {comments.length} Comments
        </h4>

        {/* Comments */}
        {comments.map((comment) => (
          <Comment key={comment.id} comment={comment} />
        ))}
      </div>
    </section>
  );
};

export default BlogComments;
