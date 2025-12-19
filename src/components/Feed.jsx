import React from 'react';
import PostCard from './PostCard';
import './Feed.css';

const Feed = ({ posts, localUserId, onDelete, isAdmin }) => {
    return (
        <div className="feed-container">
            <h2 className="feed-title">Recent Smiles</h2>

            {posts.length === 0 ? (
                <div className="empty-state">
                    <p>No activity yet. Be the first to smile!</p>
                </div>
            ) : (
                <div className="posts-grid">
                    {posts.map((post) => (
                        <PostCard
                            key={post.id}
                            post={post}
                            showDelete={post.userId === localUserId || isAdmin}
                            onDelete={() => onDelete(post.id)}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Feed;
