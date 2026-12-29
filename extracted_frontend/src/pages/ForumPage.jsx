import React, { useState, useContext } from 'react';
import { MessageSquare, ThumbsUp, Plus, Tag, Send, Sparkles } from 'lucide-react';
import { AppContext } from '../context/AppContext';

export default function ForumPage() {
  const { user } = useContext(AppContext);
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: 'Aman Verma',
      time: '2 hours ago',
      category: 'Exams',
      title: 'Tips for passing Advanced Algorithms mid-terms?',
      content: 'Anyone has previous year question papers or good resources for dynamic programming and graphs?',
      upvotes: 14,
      comments: [
        { id: 1, author: 'Priya Sharma', text: 'Check the Study Material section in this app, uploaded notes are great!' }
      ]
    },
    {
      id: 2,
      author: 'Sneha Gupta',
      time: '5 hours ago',
      category: 'Hostel Life',
      title: 'Mess menu feedback for upcoming week',
      content: 'Do you guys like the Wednesday special dinner option or should we request a change?',
      upvotes: 28,
      comments: []
    }
  ]);

  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newCategory, setNewCategory] = useState('Academics');
  const [activeCommentId, setActiveCommentId] = useState(null);
  const [commentText, setCommentText] = useState('');

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const post = {
      id: Date.now(),
      author: user?.name || 'Roshni Singh',
      time: 'Just now',
      category: newCategory,
      title: newTitle,
      content: newContent,
      upvotes: 1,
      comments: []
    };

    setPosts([post, ...posts]);
    setNewTitle('');
    setNewContent('');
  };

  const handleUpvote = (id) => {
    setPosts(posts.map(p => p.id === id ? { ...p, upvotes: p.upvotes + 1 } : p));
  };

  const handleAddComment = (postId) => {
    if (!commentText.trim()) return;
    setPosts(posts.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          comments: [...p.comments, { id: Date.now(), author: user?.name || 'Roshni Singh', text: commentText }]
        };
      }
      return p;
    }));
    setCommentText('');
    setActiveCommentId(null);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-900 rounded-3xl p-8 text-white shadow-xl flex items-center justify-between">
        <div className="space-y-2">
          <span className="bg-white/20 text-xs font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-md">
            💬 Campus Community
          </span>
          <h2 className="text-3xl font-black tracking-tight">Student Q&A Forum</h2>
          <p className="text-purple-100 text-sm">Ask questions, discuss courses, share hostel tips, and connect with peers anonymously or openly.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Create Post Form */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4 h-fit">
          <h3 className="font-extrabold text-slate-900 text-sm border-b border-slate-100 pb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-600" /> Start Discussion
          </h3>
          <form onSubmit={handleCreatePost} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-600 uppercase">Category</label>
              <select 
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs outline-none focus:ring-2 focus:ring-purple-200">
                <option value="Academics">Academics</option>
                <option value="Hostel Life">Hostel Life</option>
                <option value="Events">Events & Fests</option>
                <option value="General">General</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-600 uppercase">Title</label>
              <input 
                type="text" 
                placeholder="What's on your mind?" 
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs outline-none focus:ring-2 focus:ring-purple-200"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-600 uppercase">Description</label>
              <textarea 
                rows="3"
                placeholder="Provide details..." 
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs outline-none focus:ring-2 focus:ring-purple-200 resize-none"
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-xl text-xs transition shadow-md shadow-purple-100 flex items-center justify-center gap-2">
              <Plus className="w-4 h-4" /> Publish Post
            </button>
          </form>
        </div>

        {/* Posts Feed */}
        <div className="lg:col-span-2 space-y-6">
          {posts.map((post) => (
            <div key={post.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold text-xs">
                    {post.author[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-slate-900">{post.author}</h4>
                    <p className="text-[10px] text-slate-400">{post.time}</p>
                  </div>
                </div>
                <span className="bg-purple-50 text-purple-700 text-[10px] font-extrabold px-3 py-1 rounded-lg">
                  {post.category}
                </span>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-black text-slate-900 text-base">{post.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{post.content}</p>
              </div>

              <div className="flex items-center gap-4 pt-3 border-t border-slate-100">
                <button 
                  onClick={() => handleUpvote(post.id)}
                  className="flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-purple-600 transition bg-slate-50 px-3 py-1.5 rounded-xl">
                  <ThumbsUp className="w-3.5 h-3.5" /> {post.upvotes} Upvotes
                </button>
                <button 
                  onClick={() => setActiveCommentId(activeCommentId === post.id ? null : post.id)}
                  className="flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-purple-600 transition bg-slate-50 px-3 py-1.5 rounded-xl">
                  <MessageSquare className="w-3.5 h-3.5" /> {post.comments.length} Comments
                </button>
              </div>

              {/* Comments Section */}
              {post.comments.length > 0 && (
                <div className="space-y-2 pt-2 bg-slate-50 p-4 rounded-2xl">
                  {post.comments.map(c => (
                    <div key={c.id} className="text-xs space-y-0.5 border-b border-slate-200/50 pb-2 last:border-0 last:pb-0">
                      <span className="font-bold text-slate-900">{c.author}: </span>
                      <span className="text-slate-600">{c.text}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Add Comment Input */}
              {activeCommentId === post.id && (
                <div className="flex items-center gap-2 pt-2">
                  <input 
                    type="text" 
                    placeholder="Write a comment..."
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    className="flex-1 px-3.5 py-2 bg-slate-50 rounded-xl border border-slate-200 text-xs outline-none focus:ring-2 focus:ring-purple-200"
                  />
                  <button 
                    onClick={() => handleAddComment(post.id)}
                    className="bg-purple-600 text-white p-2.5 rounded-xl hover:bg-purple-700 transition">
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}