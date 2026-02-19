import { useState } from 'react';
import { MessageCircle, ThumbsUp, Eye, Search, PlusCircle, User, ArrowLeft, Send, X } from 'lucide-react';
import { DualText, useLanguage } from '../App';

export const Forum = () => {
    const { lang } = useLanguage();
    const [posts, setPosts] = useState([
        {
            id: 1,
            title: "Best time to sow Wheat in Punjab region?",
            author: "Rajinder Singh",
            role: "Farmer",
            content: "I usually sow in early November, but with recent rains, should I wait? What are others doing?",
            likes: 24,
            views: 156,
            tags: ["Wheat", "Sowing", "Weather"],
            comments: [
                { id: 101, author: "Gurpreet S.", content: "Waiting for a week is better after rains to avoid soil compaction.", date: "2 hours ago" },
                { id: 102, author: "Expert Anil", content: "Ideally, check the soil moisture. If it's too wet, germination might be poor.", date: "1 hour ago" }
            ]
        },
        {
            id: 2,
            title: "Organic pesticide alternatives for Tomato Blight",
            author: "Sneha Patel",
            role: "Agri-Expert",
            content: "Early blight can be devastating. I've had success with a mixture of neem oil and baking soda. Has anyone tried Trichoderma?",
            likes: 45,
            views: 342,
            tags: ["Organic", "Pest Control", "Tomato"],
            comments: [
                { id: 201, author: "Vijay K.", content: "Trichoderma viride is excellent! Used it last season with 90% success.", date: "3 hours ago" }
            ]
        },
        {
            id: 3,
            title: "New PM-KISAN installment date?",
            author: "Amit Kumar",
            role: "Farmer",
            content: "Does anyone know when the 16th installment is being released? I heard it might be delayed.",
            likes: 156,
            views: 1205,
            tags: ["Government Scheme", "Subsidy"],
            comments: []
        }
    ]);

    const [selectedPost, setSelectedPost] = useState(null);
    const [showNewPostModal, setShowNewPostModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const [newPostTitle, setNewPostTitle] = useState('');
    const [newPostContent, setNewPostContent] = useState('');
    const [newComment, setNewComment] = useState('');

    const filteredPosts = posts.filter(post =>
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.content.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleAddPost = (e) => {
        e.preventDefault();
        if (!newPostTitle.trim() || !newPostContent.trim()) return;
        const newPost = { id: posts.length + 1, title: newPostTitle, author: "Me", role: "Farmer", content: newPostContent, likes: 0, views: 1, tags: ["Question"], comments: [] };
        setPosts([newPost, ...posts]);
        setNewPostTitle(''); setNewPostContent(''); setShowNewPostModal(false);
    };

    const handleAddComment = (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;
        const updatedPosts = posts.map(post => {
            if (post.id === selectedPost.id) {
                const commentObj = { id: post.comments.length + 1000, author: "Me", content: newComment, date: "Just now" };
                const updatedPost = { ...post, comments: [...post.comments, commentObj] };
                setSelectedPost(updatedPost);
                return updatedPost;
            }
            return post;
        });
        setPosts(updatedPosts);
        setNewComment('');
    };

    if (selectedPost) {
        return (
            <div className="animate-fade-in" style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
                <button
                    onClick={() => setSelectedPost(null)}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer', marginBottom: '2rem', fontSize: '1rem' }}
                >
                    <ArrowLeft size={18} /> Back to Forum
                </button>

                <div className="glass-panel" style={{ padding: '2rem', textAlign: 'left', marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><User size={20} /></div>
                        <div>
                            <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{selectedPost.author}</div>
                            <div style={{ fontSize: '0.9rem', color: '#10b981' }}>{selectedPost.role}</div>
                        </div>
                    </div>
                    <h2 style={{ fontSize: '1.75rem', marginBottom: '1rem' }}>{selectedPost.title}</h2>
                    <p style={{ color: '#e2e8f0', fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>{selectedPost.content}</p>
                    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
                        {selectedPost.tags.map(tag => (
                            <span key={tag} style={{ padding: '0.2rem 0.6rem', background: 'rgba(59, 130, 246, 0.2)', color: '#60a5fa', borderRadius: '12px', fontSize: '0.8rem' }}>{tag}</span>
                        ))}
                    </div>
                </div>

                <h3 style={{ textAlign: 'left', marginBottom: '1.5rem' }}>Comments ({selectedPost.comments.length})</h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                    {selectedPost.comments.map(comment => (
                        <div key={comment.id} className="glass-panel" style={{ padding: '1.25rem', textAlign: 'left', background: 'rgba(255,255,255,0.03)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <span style={{ fontWeight: 'bold', color: '#10b981' }}>{comment.author}</span>
                                <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{comment.date}</span>
                            </div>
                            <p style={{ margin: 0, color: '#f8fafc', lineHeight: '1.5' }}>{comment.content}</p>
                        </div>
                    ))}
                    {selectedPost.comments.length === 0 && (
                        <p style={{ color: '#94a3b8', textAlign: 'left' }}>No comments yet. Be the first to reply!</p>
                    )}
                </div>

                <form onSubmit={handleAddComment} style={{ display: 'flex', gap: '0.75rem' }}>
                    <input
                        type="text"
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Write a comment..."
                        style={{ flex: 1, padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', borderRadius: '12px', color: 'white', fontSize: '1rem' }}
                    />
                    <button type="submit" className="btn-primary" style={{ padding: '0 1.5rem' }}><Send size={20} /></button>
                </form>
            </div>
        );
    }

    return (
        <div className="animate-fade-in" style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div style={{ textAlign: 'left' }}>
                    <h2 style={{ fontSize: '2rem', margin: 0 }}><DualText english="Community Forum" id="forum_title" /></h2>
                </div>
                <button onClick={() => setShowNewPostModal(true)} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <PlusCircle size={20} /> <DualText english="New Question" id="forum_new_q" style={{ alignItems: 'center' }} />
                </button>
            </div>

            <div style={{ marginBottom: '2rem', position: 'relative' }}>
                <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                <input
                    type="text"
                    placeholder="Search discussions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', borderRadius: '12px', color: 'white', fontSize: '1rem', outline: 'none' }}
                />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {filteredPosts.map(post => (
                    <div
                        key={post.id}
                        className="glass-panel"
                        style={{ padding: '1.5rem', transition: 'transform 0.2s', cursor: 'pointer', textAlign: 'left' }}
                        onClick={() => setSelectedPost(post)}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><User size={16} /></div>
                                <div>
                                    <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>{post.author}</div>
                                    <div style={{ fontSize: '0.8rem', color: '#10b981' }}>{post.role}</div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                {post.tags.map(tag => (
                                    <span key={tag} style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.2)', color: '#60a5fa', border: '1px solid rgba(59, 130, 246, 0.3)' }}>{tag}</span>
                                ))}
                            </div>
                        </div>

                        <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.25rem' }}>{post.title}</h3>

                        <div style={{ display: 'flex', gap: '1.5rem', color: '#94a3b8', fontSize: '0.9rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem' }}>
                            <button
                                style={{ background: 'transparent', border: 'none', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}
                                onClick={(e) => { e.stopPropagation(); setSelectedPost(post); }}
                            >
                                <MessageCircle size={16} /> {post.comments.length} comments
                            </button>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><ThumbsUp size={16} /> {post.likes}</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Eye size={16} /> {post.views}</div>
                        </div>
                    </div>
                ))}
            </div>

            {showNewPostModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
                    <div className="glass-panel" style={{ maxWidth: '600px', width: '100%', padding: '2rem', position: 'relative', textAlign: 'left' }}>
                        <button onClick={() => setShowNewPostModal(false)} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}><X size={24} /></button>
                        <h2 style={{ marginTop: 0 }}>Ask the Community</h2>
                        <form onSubmit={handleAddPost}>
                            <input type="text" value={newPostTitle} onChange={(e) => setNewPostTitle(e.target.value)} placeholder="Question Title" style={{ width: '100%', padding: '0.75rem', marginBottom: '1rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)', borderRadius: '8px', color: 'white' }} />
                            <textarea rows="5" value={newPostContent} onChange={(e) => setNewPostContent(e.target.value)} placeholder="Details..." style={{ width: '100%', padding: '0.75rem', marginBottom: '1rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)', borderRadius: '8px', color: 'white', resize: 'none' }} />
                            <button type="submit" className="btn-primary" style={{ width: '100%', padding: '1rem' }}>Post Question</button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};
