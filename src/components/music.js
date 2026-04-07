import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useMemo, useRef, useState } from 'react';
export default function Music({ isOpen, onClose }) {
    const audioRef = useRef(null);
    const songs = useMemo(() => [
        {
            id: 1,
            title: 'Calm Synth',
            artist: 'Sample Demo',
            file: 'https://download.samplelib.com/mp3/sample-15s.mp3',
        },
        {
            id: 2,
            title: 'Soft Melody',
            artist: 'Sample Demo',
            file: 'https://download.samplelib.com/mp3/sample-12s.mp3',
        },
        {
            id: 3,
            title: 'Light Background',
            artist: 'Sample Demo',
            file: 'https://download.samplelib.com/mp3/sample-9s.mp3',
        },
    ], []);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [audioError, setAudioError] = useState('');
    const currentSong = songs[currentIndex];
    useEffect(() => {
        if (!isOpen) {
            setIsPlaying(false);
            setCurrentTime(0);
            setDuration(0);
            setAudioError('');
            if (audioRef.current) {
                audioRef.current.pause();
            }
            return;
        }
    }, [isOpen]);
    useEffect(() => {
        if (!audioRef.current)
            return;
        const audio = audioRef.current;
        setAudioError('');
        setCurrentTime(0);
        setDuration(0);
        audio.load();
        if (isPlaying) {
            audio.play().catch((error) => {
                console.error('No se pudo reproducir el audio:', error);
                setIsPlaying(false);
                setAudioError('No se pudo reproducir este link de audio.');
            });
        }
    }, [currentIndex]);
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio)
            return;
        const updateTime = () => setCurrentTime(audio.currentTime || 0);
        const updateDuration = () => setDuration(audio.duration || 0);
        const onEnded = async () => {
            const nextIndex = (currentIndex + 1) % songs.length;
            setCurrentIndex(nextIndex);
        };
        const onError = () => {
            setIsPlaying(false);
            setAudioError('El link de esta canción falló o no permite reproducción.');
        };
        audio.addEventListener('timeupdate', updateTime);
        audio.addEventListener('loadedmetadata', updateDuration);
        audio.addEventListener('ended', onEnded);
        audio.addEventListener('error', onError);
        return () => {
            audio.removeEventListener('timeupdate', updateTime);
            audio.removeEventListener('loadedmetadata', updateDuration);
            audio.removeEventListener('ended', onEnded);
            audio.removeEventListener('error', onError);
        };
    }, [currentIndex, songs.length]);
    const togglePlay = async () => {
        if (!audioRef.current)
            return;
        if (isPlaying) {
            audioRef.current.pause();
            setIsPlaying(false);
        }
        else {
            try {
                setAudioError('');
                await audioRef.current.play();
                setIsPlaying(true);
            }
            catch (error) {
                console.error('No se pudo reproducir el audio:', error);
                setAudioError('El navegador bloqueó o no pudo reproducir el audio.');
            }
        }
    };
    const changeSong = (index) => {
        setCurrentIndex(index);
    };
    const handleSeek = (e) => {
        if (!audioRef.current)
            return;
        const newTime = Number(e.target.value);
        audioRef.current.currentTime = newTime;
        setCurrentTime(newTime);
    };
    const formatTime = (seconds) => {
        if (!seconds || Number.isNaN(seconds))
            return '0:00';
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };
    if (!isOpen)
        return null;
    return (_jsx("div", { className: "widget-overlay", children: _jsxs("div", { className: "widget-box music-player-box", children: [_jsxs("div", { className: "widget-header", children: [_jsxs("div", { children: [_jsx("p", { className: "widget-tag", children: "Zona de m\u00FAsica" }), _jsx("h2", { className: "widget-title music-title", children: "\uD83C\uDFB5 MUSIC PLAYER" })] }), _jsx("button", { className: "close-x", onClick: onClose, children: "\u2715" })] }), _jsx("audio", { ref: audioRef, src: currentSong.file, preload: "metadata" }), _jsxs("div", { className: "music-visual-card", children: [_jsxs("div", { className: "music-top-line", children: [_jsxs("div", { children: [_jsx("p", { className: "music-song-title", children: currentSong.title }), _jsx("p", { className: "music-song-artist", children: currentSong.artist })] }), _jsx("div", { className: "music-badge", children: isPlaying ? 'Playing' : 'Paused' })] }), _jsx("div", { className: "waveform", children: Array.from({ length: 32 }).map((_, i) => (_jsx("span", { className: `wave-bar ${isPlaying ? 'animate-wave' : ''}`, style: { animationDelay: `${i * 0.08}s` } }, i))) }), _jsxs("div", { className: "progress-block", children: [_jsx("input", { type: "range", min: "0", max: duration || 0, value: currentTime, onChange: handleSeek, className: "music-slider" }), _jsxs("div", { className: "time-row", children: [_jsx("span", { children: formatTime(currentTime) }), _jsx("span", { children: formatTime(duration) })] })] }), _jsxs("div", { className: "music-controls", children: [_jsx("button", { className: "circle-control", onClick: () => changeSong((currentIndex - 1 + songs.length) % songs.length), children: "\u23EE" }), _jsx("button", { className: "main-play-button", onClick: togglePlay, children: isPlaying ? '⏸' : '▶' }), _jsx("button", { className: "circle-control", onClick: () => changeSong((currentIndex + 1) % songs.length), children: "\u23ED" })] }), audioError && (_jsx("p", { style: {
                                marginTop: '14px',
                                color: '#ffb8b8',
                                fontSize: '13px',
                                textAlign: 'center',
                            }, children: audioError }))] }), _jsxs("div", { className: "playlist-panel", children: [_jsx("h3", { children: "Playlist online" }), _jsx("ul", { className: "music-list modern-list", children: songs.map((song, index) => (_jsxs("li", { className: `music-item ${currentIndex === index ? 'active-song' : ''}`, onClick: () => changeSong(index), children: [_jsxs("div", { children: [_jsx("strong", { children: song.title }), _jsx("p", { children: song.artist })] }), _jsx("span", { children: currentIndex === index ? '●' : '○' })] }, song.id))) })] }), _jsx("p", { className: "widget-tip", children: "Esta versi\u00F3n usa links directos de audio online." })] }) }));
}
