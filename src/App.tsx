import { useState } from "react";
import { useBlogs, useBlog, useCreateBlog } from "./hooks/useBlogs";
import { format } from "date-fns";
// Change this line to use the specific icon path to avoid version conflicts
import { PlusCircle, Loader2 } from "lucide-react";

export default function App() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);
  const { data: blogs, isLoading } = useBlogs();
  const { data: selectedBlog, isFetching: isDetailLoading } =
    useBlog(selectedId);
  const createMutation = useCreateBlog();

  const handleCreate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newBlog = {
      title: formData.get("title") as string,
      category: [(formData.get("category") as string).toUpperCase()],
      description: formData.get("description") as string,
      content: formData.get("content") as string,
      date: new Date().toISOString(),
      coverImage:
        "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg",
    };
    createMutation.mutate(newBlog, { onSuccess: () => setShowModal(false) });
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* Header */}
      <header className="h-16 border-b border-slate-800 flex items-center justify-between px-6 bg-slate-900/50 backdrop-blur-md">
        <h1 className="text-xl font-bold text-white tracking-tight">
          Blog-up
        </h1>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm font-medium transition-all"
        >
          <PlusCircle size={18} /> New Post
        </button>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel */}
        <aside className="w-1/3 border-r border-slate-800 overflow-y-auto p-4 space-y-4">
          <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest px-2">
            Latest Articles
          </h2>
          {isLoading ? (
            <Loader2 className="animate-spin mx-auto mt-10 text-slate-500" />
          ) : (
            blogs?.map((blog) => (
              <div
                key={blog.id}
                onClick={() => setSelectedId(blog.id)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${selectedId === blog.id ? "bg-blue-500/10 border-blue-500" : "bg-slate-900 border-slate-800 hover:border-slate-700"}`}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-bold text-rose-500 uppercase">
                    {blog.category[0]}
                  </span>
                  <span className="text-[10px] text-slate-500">
                    {format(new Date(blog.date), "dd MMM")}
                  </span>
                </div>
                <h3 className="font-semibold text-blue-400 mb-1">
                  {blog.title}
                </h3>
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                  {blog.description}
                </p>
              </div>
            ))
          )}
        </aside>

        {/* Right Panel */}
        <main className="w-2/3 overflow-y-auto bg-slate-950 p-12">
          {selectedBlog ? (
            <div className="max-w-3xl mx-auto animate-in fade-in duration-500">
              <img
                src={selectedBlog.coverImage}
                className="w-full h-80 object-cover rounded-2xl mb-8 shadow-2xl"
                alt=""
              />
              <h1 className="text-5xl font-extrabold mb-4">
                {selectedBlog.title}
              </h1>
              <div className="flex items-center gap-4 text-slate-400 text-sm mb-8 border-y border-slate-800 py-4">
                <span className="text-blue-400 font-bold">
                  {selectedBlog.category.join(" & ")}
                </span>
                <span>•</span>
                <span>
                  {format(new Date(selectedBlog.date), "MMMM dd, yyyy")}
                </span>
              </div>
              <p className="text-xl text-slate-300 font-medium leading-relaxed mb-6 italic">
                {selectedBlog.description}
              </p>
              <div className="prose prose-invert text-slate-400 leading-loose text-lg whitespace-pre-wrap">
                {selectedBlog.content}
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-slate-600">
              Select an article to start reading
            </div>
          )}
        </main>
      </div>

      {/* Create Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 p-8 rounded-2xl w-full max-w-md border border-slate-800">
            <h2 className="text-2xl font-bold mb-4">New Article</h2>
            <form onSubmit={handleCreate} className="space-y-4">
              <input
                name="title"
                placeholder="Title"
                required
                className="w-full bg-slate-800 p-3 rounded"
              />
              <input
                name="category"
                placeholder="Category"
                required
                className="w-full bg-slate-800 p-3 rounded"
              />
              <input
                name="description"
                placeholder="Short Summary"
                required
                className="w-full bg-slate-800 p-3 rounded"
              />
              <textarea
                name="content"
                placeholder="Content"
                required
                className="w-full bg-slate-800 p-3 rounded h-32"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 p-2 text-slate-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 p-2 rounded font-bold"
                >
                  Publish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
