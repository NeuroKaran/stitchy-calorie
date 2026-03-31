'use client';

import { useState, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import useStore from '@/store/useStore';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import SkeletonLoader from '@/components/ui/SkeletonLoader';
import BottomNav from '@/components/layout/BottomNav';
import StitchMascot from '@/components/ui/StitchMascot';
import BackButton from '@/components/ui/BackButton';
import styles from './page.module.css';

export default function ScanPage() {
    const router = useRouter();
    const { addMeal, isScanning, setScanning } = useStore();
    const [phase, setPhase] = useState('camera'); // camera | recording | processing | results | noFood
    const [capturedImage, setCapturedImage] = useState(null);
    const [audioBlob, setAudioBlob] = useState(null);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);
    const [isRecording, setIsRecording] = useState(false);

    const videoRef = useRef(null);
    const streamRef = useRef(null);
    const mediaRecorderRef = useRef(null);
    const chunksRef = useRef([]);
    const fileInputRef = useRef(null);

    // Start camera preview
    const startCamera = useCallback(async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 960 } },
            });
            streamRef.current = stream;
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
        } catch (err) {
            setError('Camera access denied. Please allow camera permissions.');
        }
    }, []);

    const stopCamera = useCallback(() => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach((t) => t.stop());
            streamRef.current = null;
        }
    }, []);

    // Capture image from video
    const captureImage = useCallback(() => {
        if (!videoRef.current) return null;
        const canvas = document.createElement('canvas');
        canvas.width = videoRef.current.videoWidth;
        canvas.height = videoRef.current.videoHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(videoRef.current, 0, 0);
        return canvas.toDataURL('image/jpeg', 0.85);
    }, []);

    // Start recording (capture + audio)
    const startRecording = async () => {
        // Capture the image first
        const imageData = captureImage();
        if (imageData) {
            setCapturedImage(imageData);
        }

        // Start audio recording
        try {
            const audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const mediaRecorder = new MediaRecorder(audioStream);
            mediaRecorderRef.current = mediaRecorder;
            chunksRef.current = [];

            mediaRecorder.ondataavailable = (e) => {
                if (e.data.size > 0) chunksRef.current.push(e.data);
            };

            mediaRecorder.onstop = () => {
                const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
                setAudioBlob(blob);
                audioStream.getTracks().forEach((t) => t.stop());
            };

            mediaRecorder.start();
            setIsRecording(true);
            setPhase('recording');
        } catch (err) {
            // If no mic, proceed with image only
            setPhase('processing');
            processPayload(imageData, null);
        }
    };

    // Stop recording
    const stopRecording = () => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
            setPhase('processing');
            // Process will happen after audioBlob state updates
            // We'll use a slight delay to ensure blob is ready
            setTimeout(() => {
                const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
                processPayload(capturedImage, blob);
            }, 200);
        }
    };

    // Handle gallery image upload
    const handleGalleryUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (ev) => {
            const imageData = ev.target.result;
            setCapturedImage(imageData);
            setPhase('processing');
            stopCamera();
            processPayload(imageData, null);
        };
        reader.readAsDataURL(file);

        // Reset file input so the same file can be selected again
        e.target.value = '';
    };

    // Process the multimodal payload
    const processPayload = async (image, audio) => {
        setScanning(true);
        setError(null);

        try {
            const formData = new FormData();
            if (image) {
                formData.append('image', image);
            }
            if (audio) {
                formData.append('audio', audio, 'recording.webm');
            }

            const response = await fetch('/api/analyze', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                const errData = await response.json().catch(() => ({}));
                throw new Error(errData.error || `Analysis failed (${response.status})`);
            }

            const data = await response.json();

            // Handle "no food detected" — Gemini returned empty items
            if (!data.items || data.items.length === 0) {
                setPhase('noFood');
                return;
            }

            setResult(data);
            setPhase('results');
        } catch (err) {
            console.error('Food analysis error:', err);
            setError(err.message || 'Failed to analyze food. Please try again.');
            setPhase('camera');
            startCamera();
        } finally {
            setScanning(false);
            stopCamera();
        }
    };

    // Save the meal to store
    const saveMeal = () => {
        if (!result) return;
        const hour = new Date().getHours();
        let mealType = 'snack';
        if (hour >= 6 && hour < 10) mealType = 'breakfast';
        else if (hour >= 12 && hour < 15) mealType = 'lunch';
        else if (hour >= 19 && hour < 23) mealType = 'dinner';

        addMeal({
            type: mealType,
            items: result.items,
            totalCalories: result.total.calories,
            totalProtein: result.total.protein_g,
            totalCarbs: result.total.carbs_g,
            totalFats: result.total.fats_g,
            imageUrl: capturedImage,
        });
        router.push('/dashboard');
    };

    // Reset to camera
    const retake = () => {
        setPhase('camera');
        setResult(null);
        setCapturedImage(null);
        setAudioBlob(null);
        setError(null);
        startCamera();
    };

    return (
        <>
            <main className={styles.page}>
                {/* Camera Phase */}
                {(phase === 'camera' || phase === 'recording') && (
                    <div className={styles.cameraView}>
                        {/* Back button */}
                        <div className={styles.backArea}>
                            <BackButton className={styles.backBtnCamera} />
                        </div>

                        <video
                            ref={(el) => {
                                videoRef.current = el;
                                if (el && !streamRef.current) startCamera();
                            }}
                            autoPlay
                            playsInline
                            muted
                            className={styles.video}
                        />

                        {/* Viewfinder overlay */}
                        <div className={styles.viewfinder}>
                            <div className={styles.corner} style={{ top: 0, left: 0 }} />
                            <div className={styles.corner} style={{ top: 0, right: 0 }} />
                            <div className={styles.corner} style={{ bottom: 0, left: 0 }} />
                            <div className={styles.corner} style={{ bottom: 0, right: 0 }} />
                        </div>

                        {/* Recording indicator */}
                        {isRecording && (
                            <div className={styles.recordingBadge}>
                                <span className={styles.recordDot} />
                                REC
                            </div>
                        )}

                        {/* Hidden file input for gallery */}
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleGalleryUpload}
                            style={{ display: 'none' }}
                        />

                        {/* Capture button area */}
                        <div className={styles.captureArea}>
                            <p className={styles.captureHint}>
                                {phase === 'camera'
                                    ? 'Point & hold down to describe meal'
                                    : 'Release when finished speaking'}
                            </p>

                            <div className={styles.captureRow}>
                                {/* Gallery button */}
                                <button
                                    className={styles.galleryBtn}
                                    onClick={() => fileInputRef.current?.click()}
                                    title="Upload from gallery"
                                >
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                                        <circle cx="8.5" cy="8.5" r="1.5" />
                                        <polyline points="21 15 16 10 5 21" />
                                    </svg>
                                </button>

                                {/* Camera capture / stop button */}
                                {phase === 'camera' ? (
                                    <button
                                        className={styles.captureBtn}
                                        onMouseDown={startRecording}
                                        onTouchStart={startRecording}
                                    >
                                        <div className={styles.captureBtnInner}>
                                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                                                <circle cx="12" cy="12" r="10" />
                                                <circle cx="12" cy="12" r="3" fill="white" />
                                            </svg>
                                        </div>
                                    </button>
                                ) : (
                                    <button
                                        className={`${styles.captureBtn} ${styles.recording}`}
                                        onMouseUp={stopRecording}
                                        onTouchEnd={stopRecording}
                                    >
                                        <div className={styles.captureBtnInner}>
                                            <div className={styles.stopIcon} />
                                        </div>
                                        <div className={styles.pulseRing} />
                                    </button>
                                )}

                                {/* Spacer to center the capture button */}
                                <div className={styles.galleryBtnSpacer} />
                            </div>
                        </div>
                    </div>
                )}

                {/* Processing Phase */}
                {phase === 'processing' && (
                    <div className={styles.processingView}>
                        <div className={styles.processingContent}>
                            <div className={styles.processingIcon}>
                                <StitchMascot mood="eating" size={80} />
                            </div>
                            <h2 className={styles.processingTitle}>Analyzing meal...</h2>
                            <p className={styles.processingDesc}>
                                Stitch is identifying ingredients and calculating your nutrition.
                            </p>
                            <div className={styles.skeletonArea}>
                                <SkeletonLoader variant="card" lines={3} />
                            </div>
                        </div>
                    </div>
                )}

                {/* No Food Detected Phase */}
                {phase === 'noFood' && (
                    <div className={styles.processingView}>
                        <div className={styles.processingContent}>
                            <div className={styles.processingIcon}>
                                <StitchMascot mood="sleeping" size={80} />
                            </div>
                            <h2 className={styles.processingTitle}>No Food Detected</h2>
                            <p className={styles.processingDesc}>
                                Stitch couldn&apos;t find any food in this image. Try pointing the camera at your meal and make sure it&apos;s clearly visible.
                            </p>
                            <div className={styles.resultActions} style={{ marginTop: '24px' }}>
                                <Button variant="primary" onClick={retake} fullWidth size="lg">
                                    Try Again
                                </Button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Results Phase */}
                {phase === 'results' && result && (
                    <div className={styles.resultsView}>
                        <div className={styles.resultsHeader}>
                            <div className={styles.resultsMascot}>
                                <StitchMascot mood="happy" size={48} />
                            </div>
                            <div>
                                <h2 className={styles.resultsTitle}>Logged It! ✅</h2>
                                <p className={styles.resultsDesc}>{result.items.length} ingredients found</p>
                            </div>
                        </div>

                        {/* Captured image preview - Polaroid style */}
                        {capturedImage && (
                            <div className={styles.imagePreview}>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={capturedImage} alt="Captured meal" className={styles.previewImg} />
                            </div>
                        )}

                        {/* Total summary */}
                        <Card variant="gradient">
                            <div className={styles.totalGrid}>
                                <div className={styles.totalItem}>
                                    <span className={styles.totalValue}>{result.total.calories}</span>
                                    <span className={styles.totalLabel}>kcal</span>
                                </div>
                                <div className={styles.totalItem}>
                                    <span className={styles.totalValue} style={{ color: 'var(--macro-protein)' }}>{result.total.protein_g}</span>
                                    <span className={styles.totalLabel}>Pro</span>
                                </div>
                                <div className={styles.totalItem}>
                                    <span className={styles.totalValue} style={{ color: 'var(--macro-carbs)' }}>{result.total.carbs_g}</span>
                                    <span className={styles.totalLabel}>Carbs</span>
                                </div>
                                <div className={styles.totalItem}>
                                    <span className={styles.totalValue} style={{ color: 'var(--macro-fats)' }}>{result.total.fats_g}</span>
                                    <span className={styles.totalLabel}>Fats</span>
                                </div>
                            </div>
                        </Card>

                        {/* Ingredient list */}
                        <div className={styles.ingredientList}>
                            {result.items.map((item, idx) => (
                                <Card key={idx} hoverable>
                                    <div className={styles.ingredientCard}>
                                        <div className={styles.ingredientInfo}>
                                            <div className={styles.ingredientName}>{item.name}</div>
                                            <div className={styles.ingredientQty}>{item.quantity}</div>
                                            {item.source && (
                                                <div className={styles.confidenceBadge}>
                                                    {item.source === 'voice' && '🎤 Voice'}
                                                    {item.source === 'image' && '📷 Image'}
                                                    {item.source === 'voice+image' && '🔗 Both'}
                                                    {item.confidence && (
                                                        <span className={styles.confidenceScore}>
                                                            {Math.round(item.confidence * 100)}% Match
                                                        </span>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                        <div className={styles.ingredientCal}>
                                            <span>{item.calories}</span>
                                            <small>kcal</small>
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>

                        {/* Actions */}
                        <div className={styles.resultActions}>
                            <Button variant="secondary" onClick={retake} size="lg">
                                Retake
                            </Button>
                            <Button variant="primary" onClick={saveMeal} fullWidth size="lg">
                                Confirm & Save
                            </Button>
                        </div>
                    </div>
                )}

                {/* Error */}
                {error && (
                    <div className={styles.errorBanner}>
                        <p>{error}</p>
                        <Button variant="ghost" size="sm" onClick={() => setError(null)}>✖</Button>
                    </div>
                )}
            </main>
            {phase === 'results' && <BottomNav />}
        </>
    );
}
