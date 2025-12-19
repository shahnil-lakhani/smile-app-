import React from 'react';

const PostCard = ({ post, showDelete, onDelete }) => {
    const { image, smileScore, timestamp } = post;

    // Dynamic color based on score
    const getScoreColor = (score) => {
        if (score >= 4) return 'var(--success)'; // High score
        if (score >= 2) return 'var(--accent)'; // Medium
        return 'var(--primary)'; // Low
    };

    return (
        <div className="post-card fade-in">
            <div className="post-image-wrapper">
                <img src={image} alt="Smile Capture" className="post-image" />
                <div className="score-badge" style={{ backgroundColor: getScoreColor(smileScore) }}>
                    <span className="score-val">{smileScore}/5</span>
                    <span className="score-label">Smile Score</span>
                </div>

                {showDelete && (
                    <button
                        onClick={onDelete}
                        style={{
                            position: 'absolute',
                            top: '12px',
                            left: '12px',
                            background: 'rgba(0,0,0,0.6)',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '50%',
                            width: '32px',
                            height: '32px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.2rem'
                        }}
                        title="Delete your smile"
                    >
                        🗑️
                    </button>
                )}
            </div>
            <div className="post-footer">
                <div className="user-info">
                    <div className="avatar">You</div>
                    <span className="time">{timestamp}</span>
                </div>
                <div className="tokens">
                    <span className="token-icon">🪙</span> +{smileScore * 10}
                </div>
            </div>
        </div>
    );
};

export default PostCard;
