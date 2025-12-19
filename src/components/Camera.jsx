import React, { useRef, useState, useEffect } from 'react';
import './Camera.css'; // We'll create this for specific camera styles

const Camera = ({ onCapture }) => {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const [isStreaming, setIsStreaming] = useState(false);
    const [analyzing, setAnalyzing] = useState(false);

    useEffect(() => {
        startCamera();
        return () => stopCamera();
    }, []);

    const startCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: "user" },
                audio: false
            });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                setIsStreaming(true);
            }
        } catch (err) {
            console.error("Error accessing camera:", err);
            alert("Could not access camera. Please allow permissions.");
        }
    };

    const stopCamera = () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const tracks = videoRef.current.srcObject.getTracks();
            tracks.forEach(track => track.stop());
            setIsStreaming(false);
        }
    };

    const handleCapture = () => {
        if (!videoRef.current || !canvasRef.current) return;

        setAnalyzing(true);

        // Slight delay to simulate "analysis"
        setTimeout(() => {
            const context = canvasRef.current.getContext('2d');
            const { videoWidth, videoHeight } = videoRef.current;

            canvasRef.current.width = videoWidth;
            canvasRef.current.height = videoHeight;
            context.drawImage(videoRef.current, 0, 0, videoWidth, videoHeight);

            const imageSrc = canvasRef.current.toDataURL('image/webp');

            // Mock score generation
            const mockScore = Math.floor(Math.random() * 5) + 1; // 1-5

            onCapture({
                id: Date.now(),
                image: imageSrc,
                smileScore: mockScore,
                timestamp: new Date().toLocaleTimeString(),
            }); // Call parent handler

            setAnalyzing(false);
        }, 1500);
    };

    return (
        <div className="camera-container fade-in">
            <div className="video-wrapper">
                <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className={analyzing ? "scanning" : ""}
                />
                <canvas ref={canvasRef} style={{ display: 'none' }} />

                {analyzing && (
                    <div className="overlay-analyzing">
                        <div className="scanner-line"></div>
                        <p>Analyzing Smile...</p>
                    </div>
                )}
            </div>

            <div className="camera-controls">
                <button
                    className="capture-btn"
                    onClick={handleCapture}
                    disabled={analyzing || !isStreaming}
                >
                    <div className="inner-circle"></div>
                </button>
                <p className="instruction">Tap to Smile & Earn!</p>
            </div>
        </div>
    );
};

export default Camera;
