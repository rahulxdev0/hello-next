import React, { useCallback, useEffect, useState } from "react";
import {
  Eye,
  MessageCircle,
  Bookmark,
  MoreVertical,
  Trash,
} from "lucide-react";
import DeleteModal from "./DeleteModal";
interface Post {
  id: number;
  title: string;
  body: string;
  tags: string[];
  reactions: {
    likes: number;
    dislikes: number;
  };
  views: number;
  userId: number;
}

function PostCard({ post }: { post: Post }) {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDeleteClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDeleteModalOpen(true);
  }, []);

  const handleConfirmDelete = useCallback(async () => {
    setIsDeleting(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // In a real app, you would call your delete API here
      // await deletePost(post.id);

      console.log(`Deleted post ${post.id}`);

      // You would typically call a function from parent to remove from state
      // For now, we'll just close the modal and show success
      setIsDeleteModalOpen(false);

      // Show success message (you could add a toast notification here)
      alert(`Post "${post.title}" has been deleted successfully!`);
    } catch (error) {
      console.error("Failed to delete post:", error);
      alert("Failed to delete post. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  }, [post.id, post.title]);

  const handleCancelDelete = useCallback(() => {
    setIsDeleteModalOpen(false);
  }, []);

  return (
    <>
      <div className="bg-black/20 rounded-2xl p-6 shadow-2xl hover:shadow-gray-700/20 transition-all duration-300 border border-gray-700 hover:border-gray-600">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-2xl font-bold text-white mb-3 line-clamp-2 hover:text-emerald-300 transition-colors cursor-pointer">
              {post.title}
            </h2>

            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1.5 bg-gray-700 hover:bg-gray-600 rounded-full text-sm text-gray-300 hover:text-white transition-all cursor-pointer"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          <button className="text-gray-400 hover:text-white p-2 hover:bg-gray-700 rounded-lg transition-colors">
            <MoreVertical size={20} />
          </button>
        </div>

        <div className="mb-6">
          <p className="text-gray-300 leading-relaxed line-clamp-3 hover:line-clamp-none transition-all cursor-pointer">
            {post.body}
          </p>
        </div>

        <div className="flex items-center justify-between pt-6 border-t border-gray-700">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-gray-400">
              <Eye size={18} />
              <span className="font-medium">{post.views}</span>
              <span className="text-sm text-gray-500">views</span>
            </div>

            <button className="flex items-center gap-2 text-gray-400 hover:text-blue-400 transition-colors">
              <MessageCircle size={18} />
              <span>Comment</span>
            </button>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={handleDeleteClick}
              className="cursor-pointer"
              aria-label="delete"
            >
              <Trash size={20} />
            </button>
            <button
              className={`p-2 rounded-lg transition-colors ${
                true
                  ? "text-amber-400 bg-amber-400/10"
                  : "text-gray-400 hover:text-amber-400 hover:bg-gray-700"
              }`}
            >
              <Bookmark size={20} fill={true ? "currentColor" : "none"} />
            </button>

            <div className="flex items-center gap-3">
              <div
                className="w-8 h-8 bg-gradient-to-br from-emerald-500/100 to-emerald-700/100
 rounded-full flex items-center justify-center text-white font-bold"
              >
                {post.userId.toString().charAt(0)}
              </div>
              <div>
                <p className="text-sm text-gray-300">User {post.userId}</p>
                <p className="text-xs text-gray-500">Post #{post.id}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Engagement Stats Bar */}
        <div className="mt-4 pt-4 border-t border-gray-700 flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
              <span>
                {Math.round(
                  (post.reactions.likes /
                    (post.reactions.likes + post.reactions.dislikes)) *
                    100
                ) || 0}
                % positive
              </span>
            </div>
            <div>•</div>
            <div>{Math.floor(post.body.length / 5)} words</div>
            <div>•</div>
            <div>{Math.floor(post.body.length / 200)} min read</div>
          </div>

          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
            <span>Active</span>
          </div>
        </div>
      </div>
      <DeleteModal
        isOpen={isDeleteModalOpen}
        postTitle={post.title}
        postId={post.id}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </>
  );
}

export default PostCard;
