import React, { useState, useEffect, useRef } from 'react';
import { Send, Phone, Video, MoreVertical, Paperclip, Mic, Play, Pause, Trash, AlertCircle, X, Search as SearchIcon, Smile, Plus, Check, CheckCheck, Filter, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import Button from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import api from '../utils/api';

const VoiceBubble = ({ duration, sender }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    return (
        <div className="flex items-center gap-3 min-w-[200px]">
            <button
                onClick={() => setIsPlaying(!isPlaying)}
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all ${sender === 'me'
                    ? 'bg-white/20 text-white hover:bg-white/30'
                    : 'bg-primary-600/10 text-primary-600 hover:bg-primary-600/20 dark:bg-primary-400/20 dark:text-primary-400'
                    }`}
            >
                {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
            </button>
            <div className="flex-1 space-y-1">
                <div className="flex items-center gap-1 h-8">
                    {[...Array(20)].map((_, i) => (
                        <motion.div
                            key={i}
                            animate={isPlaying ? { height: [4, 16, 4] } : { height: 4 }}
                            transition={{
                                repeat: Infinity,
                                duration: 0.5,
                                delay: i * 0.05,
                                ease: "easeInOut"
                            }}
                            className={`w-1 rounded-full ${sender === 'me' ? 'bg-white/60' : 'bg-slate-400/50 dark:bg-slate-500/50'}`}
                            style={{ height: Math.random() * 16 + 4 }}
                        />
                    ))}
                </div>
                <div className={`text-[10px] font-bold ${sender === 'me' ? 'text-white/80' : 'text-slate-400'}`}>
                    {duration}
                </div>
            </div>
        </div>
    );
};

const Messages = () => {
    const { user } = useAuth();
    const { theme } = useTheme();
    const location = useLocation();
    const [conversations, setConversations] = useState([]);
    const [activeChat, setActiveChat] = useState(location.state?.contact || null);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isRecording, setIsRecording] = useState(false);
    const [recordingTime, setRecordingTime] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [isMessagesLoading, setIsMessagesLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [activeFilter, setActiveFilter] = useState('Toutes');
    const scrollRef = useRef(null);

    useEffect(() => {
        const fetchConversations = async () => {
            try {
                const { data } = await api.get('/messages/conversations');
                setConversations(data);
                if (data.length > 0 && !activeChat) {
                    setActiveChat(data[0].user);
                }
            } catch (err) {
                console.error('Error fetching conversations:', err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchConversations();
    }, []);

    useEffect(() => {
        if (!activeChat) return;

        const fetchMessages = async () => {
            setIsMessagesLoading(true);
            try {
                const { data } = await api.get(`/messages/${activeChat._id}`);
                setMessages(data);
            } catch (err) {
                console.error('Error fetching messages:', err);
            } finally {
                setIsMessagesLoading(false);
            }
        };
        fetchMessages();
    }, [activeChat]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    // Recording timer
    useEffect(() => {
        let interval;
        if (isRecording) {
            interval = setInterval(() => {
                setRecordingTime((prev) => prev + 1);
            }, 1000);
        } else {
            setRecordingTime(0);
        }
        return () => clearInterval(interval);
    }, [isRecording]);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    const handleSend = async (e) => {
        if (e) e.preventDefault();
        if (!activeChat) return;
        if (!input.trim() && !isRecording) return;

        const messageData = {
            recipient: activeChat._id,
            content: input,
            type: 'text'
        };

        if (isRecording) {
            messageData.type = 'voice';
            messageData.audioUrl = 'mock-audio-url'; // Simulating upload
        }

        try {
            const { data } = await api.post('/messages', messageData);
            setMessages([...messages, data]);
            setInput('');
            setIsRecording(false);
        } catch (err) {
            console.error('Error sending message:', err);
        }
    };

    return (
        <div className="flex h-[calc(100vh-64px)] bg-[#f0f2f5] dark:bg-slate-950 transition-colors duration-300 font-sans overflow-hidden">
            {/* Sidebar - Chat List */}
            <div className="w-[400px] border-r border-slate-200 dark:border-white/5 flex flex-col bg-white dark:bg-slate-900 hidden md:flex">
                {/* Sidebar Header */}
                <div className="p-4 bg-[#f0f2f5] dark:bg-slate-800/50 flex justify-between items-center shrink-0">
                    <div className="w-10 h-10 rounded-full bg-slate-300 dark:bg-slate-700 overflow-hidden">
                        {user?.image ? <img src={user.image} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center font-bold">{user?.name?.[0]}</div>}
                    </div>
                    <div className="flex gap-2">
                        <Button variant="ghost" size="sm" className="rounded-full text-slate-500 dark:text-slate-400"><Filter className="w-5 h-5" /></Button>
                        <Button variant="ghost" size="sm" className="rounded-full text-slate-500 dark:text-slate-400"><MoreVertical className="w-5 h-5" /></Button>
                    </div>
                </div>

                {/* Sidebar Search & Filters */}
                <div className="p-2 space-y-2 shrink-0">
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <SearchIcon className="h-4 w-4 text-slate-400 group-focus-within:text-primary-500" />
                        </div>
                        <input
                            type="text"
                            placeholder="Rechercher ou démarrer une discussion"
                            className="block w-full pl-10 pr-3 py-2 bg-[#f0f2f5] dark:bg-white/5 border-none rounded-lg text-sm placeholder-slate-500 focus:ring-0 transition-all font-medium"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                        {['Toutes', 'Non lues', 'Favoris', 'Groupes'].map((filter) => (
                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition-all ${activeFilter === filter
                                    ? 'bg-primary-500 text-white'
                                    : 'bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-white/10'
                                    }`}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Conversations List */}
                <div className="flex-1 overflow-y-auto">
                    {conversations.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full p-8 text-center text-slate-500">
                            <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center mb-4">
                                <SearchIcon className="w-8 h-8 opacity-20" />
                            </div>
                            <p className="text-sm font-medium">Aucune conversation trouvée</p>
                        </div>
                    ) : (
                        conversations.map((chat) => (
                            <div
                                key={chat.user?._id}
                                onClick={() => setActiveChat(chat.user)}
                                className={`px-4 py-3 flex gap-3 hover:bg-[#f5f6f6] dark:hover:bg-white/5 cursor-pointer transition-colors relative border-b border-slate-50 dark:border-white/5 ${activeChat?._id === chat.user?._id ? 'bg-[#ebebeb] dark:bg-white/10' : ''}`}
                            >
                                <div className="w-12 h-12 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-sm font-bold text-slate-700 dark:text-slate-300 shrink-0 overflow-hidden">
                                    {chat.user?.image ? <img src={chat.user.image} className="w-full h-full object-cover" /> : chat.user?.name?.[0]}
                                </div>
                                <div className="flex-1 min-w-0 flex flex-col justify-center">
                                    <div className="flex justify-between items-baseline">
                                        <h3 className="font-bold text-slate-900 dark:text-slate-100 truncate flex-1">{chat.user?.name}</h3>
                                        <span className={`text-[11px] font-bold ${chat.unread ? 'text-primary-500' : 'text-slate-500'}`}>
                                            {new Date(chat.lastMessageTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center mt-0.5">
                                        <div className="flex items-center gap-1 overflow-hidden">
                                            {!chat.unread && <CheckCheck className="w-3.5 h-3.5 text-blue-500 shrink-0" />}
                                            <p className={`text-sm truncate ${chat.unread ? 'font-bold text-slate-900 dark:text-slate-100' : 'text-slate-500 dark:text-slate-400'}`}>
                                                {chat.lastMessage || 'Envoyer un message...'}
                                            </p>
                                        </div>
                                        {chat.unread && (
                                            <span className="bg-primary-500 text-white text-[10px] font-black min-w-[18px] h-[18px] rounded-full flex items-center justify-center px-1">
                                                1
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col relative">
                {activeChat ? (
                    <>
                        {/* Chat Header */}
                        <div className="px-4 py-3 bg-[#f0f2f5] dark:bg-slate-800 flex justify-between items-center border-l border-slate-200 dark:border-white/5 shrink-0 z-20">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-bold text-slate-700 dark:text-slate-100 overflow-hidden shrink-0">
                                    {activeChat?.image ? <img src={activeChat.image} className="w-full h-full object-cover" /> : activeChat?.name?.[0]}
                                </div>
                                <div className="min-w-0">
                                    <h3 className="font-bold text-slate-900 dark:text-slate-100 truncate text-sm">{activeChat?.name}</h3>
                                    <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">En ligne aujourd'hui à {new Date().getHours()}:44</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-1">
                                <button className="p-2 text-slate-500 hover:bg-slate-200 dark:hover:bg-white/5 rounded-lg transition-all flex items-center gap-2 border border-slate-300 dark:border-white/10 px-3">
                                    <Video className="w-4 h-4" />
                                    <span className="text-[11px] font-bold">Vidéo</span>
                                </button>
                                <button className="p-2 text-slate-500 hover:bg-slate-200 dark:hover:bg-white/5 rounded-lg transition-all flex items-center gap-2 border border-slate-300 dark:border-white/10 px-3 ml-2">
                                    <Phone className="w-4 h-4" />
                                    <span className="text-[11px] font-bold uppercase transition-all">Appeler</span>
                                </button>
                                <div className="w-[1px] h-6 bg-slate-300 dark:bg-white/10 mx-2" />
                                <button className="p-2 text-slate-500 hover:bg-slate-200 dark:hover:bg-white/5 rounded-full"><SearchIcon className="w-5 h-5" /></button>
                                <button className="p-2 text-slate-500 hover:bg-slate-200 dark:hover:bg-white/5 rounded-full"><MoreVertical className="w-5 h-5" /></button>
                            </div>
                        </div>

                        {/* Messages List Area with WhatsApp Pattern */}
                        <div
                            className="flex-1 overflow-y-auto relative z-10"
                            style={{
                                backgroundColor: '#e5ddd5',
                                backgroundImage: `url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')`,
                                backgroundBlendMode: 'overlay',
                                opacity: 0.9
                            }}
                        >
                            <div
                                ref={scrollRef}
                                className="p-6 md:p-10 space-y-4 max-w-5xl mx-auto"
                            >
                                <div className="flex justify-center mb-6">
                                    <span className="px-4 py-1.5 rounded-lg bg-white/60 dark:bg-slate-800/60 backdrop-blur shadow-sm text-[11px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-300">
                                        Aujourd'hui
                                    </span>
                                </div>

                                {messages.map((msg, i) => {
                                    const isMe = msg.sender === user?._id;
                                    return (
                                        <div key={msg._id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                                            <div className={`relative max-w-[85%] md:max-w-[70%] p-2 rounded-xl shadow-sm ${isMe
                                                ? 'bg-[#dcf8c6] dark:bg-primary-950/80 text-slate-800 dark:text-white rounded-tr-none'
                                                : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-tl-none border-0'
                                                }`}>
                                                {/* Bubble Tail pseudo-elements (approximated with clip path) */}
                                                <div
                                                    className={`absolute top-0 w-3 h-3 ${isMe ? '-right-2' : '-left-2'}`}
                                                    style={{
                                                        clipPath: isMe ? 'polygon(0 0, 0% 100%, 100% 0)' : 'polygon(100% 0, 100% 100%, 0 0)',
                                                        backgroundColor: isMe ? (theme === 'dark' ? '#3d0a0a' : '#dcf8c6') : (theme === 'dark' ? '#1e293b' : 'white')
                                                    }}
                                                />

                                                <div className="px-2 py-0.5">
                                                    {msg.type === 'voice' ? (
                                                        <VoiceBubble duration={msg.duration || '0:00'} sender={isMe ? 'me' : 'them'} />
                                                    ) : (
                                                        <p className="text-[14px] leading-relaxed font-medium">{msg.content || msg.text}</p>
                                                    )}
                                                    <div className="flex items-center justify-end gap-1 mt-1">
                                                        <span className={`text-[10px] font-bold ${isMe ? 'text-slate-500' : 'text-slate-400'}`}>
                                                            {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                        </span>
                                                        {isMe && (
                                                            <CheckCheck className="w-3.5 h-3.5 text-blue-500" />
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Input Area */}
                        <div className="p-3 bg-[#f0f2f5] dark:bg-slate-800 flex items-center gap-2 z-20 shrink-0">
                            <div className="flex items-center gap-1">
                                <button className="p-2 text-slate-500 hover:bg-slate-300 dark:hover:bg-white/10 rounded-full transition-colors">
                                    <Smile className="w-6 h-6" />
                                </button>
                                <button className="p-2 text-slate-500 hover:bg-slate-300 dark:hover:bg-white/10 rounded-full transition-colors">
                                    <Plus className="w-6 h-6" />
                                </button>
                            </div>

                            <form onSubmit={handleSend} className="flex-1 flex items-center gap-2">
                                <div className="flex-1 bg-white dark:bg-slate-700/50 rounded-xl px-4 py-2 border-0 shadow-sm">
                                    <textarea
                                        rows="1"
                                        placeholder="Entrez un message"
                                        className="w-full bg-transparent border-0 focus:ring-0 text-slate-900 dark:text-slate-100 placeholder-slate-500 resize-none max-h-32 text-sm font-medium py-1"
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' && !e.shiftKey) {
                                                e.preventDefault();
                                                handleSend(e);
                                            }
                                        }}
                                    />
                                </div>

                                <div className="shrink-0">
                                    <AnimatePresence mode="wait">
                                        {input.trim() ? (
                                            <motion.button
                                                key="send"
                                                initial={{ scale: 0.8, opacity: 0 }}
                                                animate={{ scale: 1, opacity: 1 }}
                                                exit={{ scale: 0.8, opacity: 0 }}
                                                type="submit"
                                                className="w-12 h-12 rounded-full bg-secondary-500 hover:bg-secondary-600 text-white flex items-center justify-center shadow-lg transition-transform active:scale-90"
                                            >
                                                <Send className="w-5 h-5 ml-1" />
                                            </motion.button>
                                        ) : (
                                            <motion.button
                                                key="mic"
                                                initial={{ scale: 0.8, opacity: 0 }}
                                                animate={{ scale: 1, opacity: 1 }}
                                                exit={{ scale: 0.8, opacity: 0 }}
                                                type="button"
                                                onClick={() => setIsRecording(!isRecording)}
                                                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${isRecording
                                                    ? 'bg-red-500 text-white shadow-lg shadow-red-500/30'
                                                    : 'text-slate-500 hover:bg-slate-300 dark:hover:bg-white/10'
                                                    }`}
                                            >
                                                <Mic className="w-6 h-6" />
                                            </motion.button>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </form>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center bg-[#f0f2f5] dark:bg-slate-950 p-10 text-center">
                        <div className="w-32 h-32 rounded-full bg-slate-200 dark:bg-white/5 flex items-center justify-center mb-8">
                            <Send className="w-12 h-12 text-slate-400 opacity-20" />
                        </div>
                        <h2 className="text-3xl font-black text-slate-400 dark:text-slate-600 mb-4">ServeGuinée pour PC</h2>
                        <p className="max-w-md text-slate-500 dark:text-slate-400 font-medium">
                            Envoyez et recevez des messages sans que votre téléphone soit connecté.
                        </p>
                        <div className="mt-20 flex flex-col items-center">
                            <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest">
                                <ShieldCheck className="w-4 h-4 text-green-500" />
                                Chiffré de bout en bout
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Messages;
