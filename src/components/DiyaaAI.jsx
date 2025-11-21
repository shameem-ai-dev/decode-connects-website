import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';


const DiyaaAI = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { text: "Hi! I'm DiyaaAI, your Decode assistant. How can I help you today?", sender: 'bot' }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [step, setStep] = useState('GREETING'); // GREETING, NAME, COMPANY, SERVICE, CONTACT, COMPLETED
    const [leadData, setLeadData] = useState({
        name: '',
        company: '',
        service: '',
        contact: ''
    });
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        const userMsg = { text: inputValue, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInputValue('');

        // Simulate bot delay
        setTimeout(() => {
            processStep(inputValue);
        }, 600);
    };

    const processStep = (input) => {
        let botResponse = '';
        let nextStep = step;

        switch (step) {
            case 'GREETING':
                botResponse = "That's great! To better assist you, may I know your name?";
                nextStep = 'NAME';
                break;

            case 'NAME':
                setLeadData(prev => ({ ...prev, name: input }));
                botResponse = `Nice to meet you, ${input} !Which company do you represent ? (Type 'None' if not applicable)`;
                nextStep = 'COMPANY';
                break;

            case 'COMPANY':
                setLeadData(prev => ({ ...prev, company: input }));
                botResponse = "Thanks! What specific service are you looking for? (e.g., Web Dev, App Dev, Design)";
                nextStep = 'SERVICE';
                break;

            case 'SERVICE':
                setLeadData(prev => ({ ...prev, service: input }));
                botResponse = "Got it. Could you please share your contact number so our team can reach out to you?";
                nextStep = 'CONTACT';
                break;

            case 'CONTACT':
                setLeadData(prev => ({ ...prev, contact: input }));
                botResponse = "Thank you! We've received your details and will contact you shortly. Have a great day!";
                nextStep = 'COMPLETED';
                console.log("LEAD GENERATED:", { ...leadData, contact: input });
                break;

            case 'COMPLETED':
                botResponse = "Is there anything else I can help you with?";
                break;

            default:
                botResponse = "I'm here to help!";
        }

        setMessages(prev => [...prev, { text: botResponse, sender: 'bot' }]);
        setStep(nextStep);
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        className="mb-4 w-80 bg-slate-800/90 backdrop-blur-md border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
                        style={{ height: '400px' }}
                    >
                        {/* Header */}
                        <div className="bg-slate-900 p-4 border-b border-slate-700 flex justify-between items-center rounded-t-2xl">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center overflow-hidden flex-shrink-0">
                                    <img src="/diyaa-logo.png" alt="Decode Connects" className="w-full h-full object-contain p-1" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-white text-sm">Diyaa AI</h3>
                                    <p className="text-xs text-orange-400 flex items-center gap-1">
                                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                                        Online
                                    </p>
                                </div>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 p-4 overflow-y-auto space-y-3 scrollbar-thin scrollbar-thumb-slate-600">
                            {messages.map((msg, idx) => (
                                <div
                                    key={idx}
                                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} `}
                                >
                                    <div
                                        className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.sender === 'user'
                                            ? 'bg-orange-500 text-white rounded-tr-none'
                                            : 'bg-slate-700 text-slate-200 rounded-tl-none'
                                            }`}
                                    >
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <form onSubmit={handleSendMessage} className="p-3 bg-slate-900/50 border-t border-slate-700 flex gap-2">
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                placeholder="Type a message..."
                                className="flex-1 bg-slate-800 text-white text-sm rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 border border-slate-700"
                            />
                            <button
                                type="submit"
                                className="bg-orange-500 hover:bg-orange-600 text-white p-2 rounded-full transition-colors"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                                </svg>
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Toggle Button */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="relative group"
            >
                <div className={`absolute inset-0 bg-orange-500 rounded-full blur-xl opacity-40 group-hover:opacity-60 transition-opacity duration-500 ${isOpen ? 'hidden' : 'block'}`}></div>
                <div className="relative bg-gradient-to-br from-slate-800 to-slate-950 border border-slate-600 p-2 rounded-full shadow-2xl flex items-center justify-center overflow-hidden w-24 h-24">
                    {isOpen ? (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="white" className="w-8 h-8">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                        </svg>
                    ) : (
                        <motion.svg
                            viewBox="0 0 100 100"
                            className="w-full h-full drop-shadow-lg"
                            animate={{ y: [0, -5, 0] }}
                            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                        >
                            <defs>
                                <linearGradient id="metalGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#e2e8f0" />
                                    <stop offset="50%" stopColor="#94a3b8" />
                                    <stop offset="100%" stopColor="#475569" />
                                </linearGradient>
                                <linearGradient id="eyeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#fb923c" />
                                    <stop offset="100%" stopColor="#ea580c" />
                                </linearGradient>
                                <filter id="glow">
                                    <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                                    <feMerge>
                                        <feMergeNode in="coloredBlur" />
                                        <feMergeNode in="SourceGraphic" />
                                    </feMerge>
                                </filter>
                            </defs>

                            {/* Body/Neck */}
                            <path d="M 40 80 L 60 80 L 60 90 L 40 90 Z" fill="#334155" />

                            {/* Head Container */}
                            <g>
                                {/* Main Head Shape */}
                                <rect x="20" y="20" width="60" height="55" rx="12" fill="url(#metalGradient)" stroke="#334155" strokeWidth="1" />

                                {/* Screen/Face Area */}
                                <rect x="25" y="30" width="50" height="35" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1" />

                                {/* Eyes */}
                                <motion.g
                                    animate={{ scaleY: [1, 0.1, 1] }}
                                    transition={{ repeat: Infinity, duration: 3, times: [0, 0.95, 1], delay: 1 }}
                                >
                                    <circle cx="38" cy="47" r="6" fill="url(#eyeGradient)" filter="url(#glow)" />
                                    <circle cx="62" cy="47" r="6" fill="url(#eyeGradient)" filter="url(#glow)" />
                                </motion.g>

                                {/* Mouth Line (Animated) */}
                                <motion.path
                                    d="M 40 58 Q 50 63 60 58"
                                    stroke="#fb923c"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    fill="none"
                                    opacity="0.7"
                                    animate={{ d: ["M 40 58 Q 50 63 60 58", "M 40 58 Q 50 58 60 58", "M 40 58 Q 50 63 60 58"] }}
                                    transition={{ repeat: Infinity, duration: 2 }}
                                />

                                {/* Antenna */}
                                <line x1="50" y1="20" x2="50" y2="5" stroke="#94a3b8" strokeWidth="3" />
                                <motion.circle
                                    cx="50" cy="5" r="4"
                                    fill="#fb923c"
                                    animate={{ opacity: [0.5, 1, 0.5] }}
                                    transition={{ repeat: Infinity, duration: 1.5 }}
                                />
                            </g>

                            {/* Floating Particles */}
                            <motion.circle cx="15" cy="20" r="2" fill="#fb923c" animate={{ y: [0, -10, 0], opacity: [0, 1, 0] }} transition={{ duration: 2, repeat: Infinity }} />
                            <motion.circle cx="85" cy="30" r="1.5" fill="#fb923c" animate={{ y: [0, -8, 0], opacity: [0, 1, 0] }} transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }} />
                        </motion.svg>
                    )}
                </div>
            </motion.button>
        </div>
    );
};

export default DiyaaAI;
