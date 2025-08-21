// Chat Component - Floating chat with teachers and community
const Chat = ({ currentUser }) => {
    // State management
    const [isOpen, setIsOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('teachers');
    const [messages, setMessages] = useState({
        teachers: [
            {
                id: 1,
                sender: 'Dr. Sarah Wilson',
                avatar: 'SW',
                message: 'Hello! I\'m here to help with your Mathematics doubts. Feel free to ask anything!',
                time: '10:30 AM',
                isTeacher: true,
                subject: 'Mathematics'
            },
            {
                id: 2,
                sender: 'Prof. Mike Chen',
                avatar: 'MC',
                message: 'Good morning! Ready to tackle some Physics problems today?',
                time: '11:15 AM',
                isTeacher: true,
                subject: 'Physics'
            }
        ],
        community: [
            {
                id: 1,
                sender: 'Alex Kumar',
                avatar: 'AK',
                message: 'Hey everyone! Anyone working on calculus problems?',
                time: '2:45 PM',
                isTeacher: false
            },
            {
                id: 2,
                sender: 'Emma Davis',
                avatar: 'ED',
                message: 'I just solved that quadratic equation problem. Happy to help others!',
                time: '3:20 PM',
                isTeacher: false
            }
        ]
    });
    const [newMessage, setNewMessage] = useState('');
    const [onlineTeachers] = useState([
        { name: 'Dr. Sarah Wilson', avatar: 'SW', subject: 'Mathematics', status: 'online' },
        { name: 'Prof. Mike Chen', avatar: 'MC', subject: 'Physics', status: 'online' },
        { name: 'Dr. Lisa Brown', avatar: 'LB', subject: 'Chemistry', status: 'busy' },
        { name: 'Prof. John Smith', avatar: 'JS', subject: 'Biology', status: 'offline' }
    ]);

    // Handle message sending
    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        const message = {
            id: Date.now(),
            sender: currentUser.name,
            avatar: currentUser.avatar,
            message: newMessage,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isTeacher: false
        };

        setMessages(prev => ({
            ...prev,
            [activeTab]: [...prev[activeTab], message]
        }));

        setNewMessage('');

        // Simulate teacher/community response
        setTimeout(() => {
            const responses = [
                "That's a great question! Let me help you with that.",
                "I can see where you might be confused. Here's how to approach it...",
                "Good thinking! You're on the right track.",
                "Let me break this down step by step for you."
            ];
            
            const response = {
                id: Date.now() + 1,
                sender: activeTab === 'teachers' ? 'Dr. Sarah Wilson' : 'Study Buddy',
                avatar: activeTab === 'teachers' ? 'SW' : 'SB',
                message: responses[Math.floor(Math.random() * responses.length)],
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                isTeacher: activeTab === 'teachers'
            };

            setMessages(prev => ({
                ...prev,
                [activeTab]: [...prev[activeTab], response]
            }));
        }, 1000 + Math.random() * 2000);
    };

    // Get status color
    const getStatusColor = (status) => {
        switch (status) {
            case 'online': return 'bg-green-500';
            case 'busy': return 'bg-yellow-500';
            case 'offline': return 'bg-gray-500';
            default: return 'bg-gray-500';
        }
    };

    return (
        <>
            {/* Floating Chat Button */}
            <div
                className="chat-floating"
                onClick={() => setIsOpen(!isOpen)}
            >
                <i className={`fas ${isOpen ? 'fa-times' : 'fa-comments'}`}></i>
            </div>

            {/* Chat Window */}
            {isOpen && (
                <div className="chat-window fade-in">
                    {/* Chat Header */}
                    <div className="flex items-center justify-between p-4 border-b border-gray-700">
                        <div className="flex items-center">
                            <i className="fas fa-comments neon-blue mr-2"></i>
                            <h3 className="text-white font-semibold">Live Chat</h3>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-gray-400 hover:text-white transition-colors duration-200"
                        >
                            <i className="fas fa-times"></i>
                        </button>
                    </div>

                    {/* Chat Tabs */}
                    <div className="flex border-b border-gray-700">
                        <button
                            onClick={() => setActiveTab('teachers')}
                            className={`flex-1 px-4 py-3 text-sm font-medium transition-all duration-300 ${
                                activeTab === 'teachers'
                                    ? 'text-cyan-400 border-b-2 border-cyan-400'
                                    : 'text-gray-400 hover:text-white'
                            }`}
                        >
                            <i className="fas fa-chalkboard-teacher mr-2"></i>
                            Teachers
                        </button>
                        <button
                            onClick={() => setActiveTab('community')}
                            className={`flex-1 px-4 py-3 text-sm font-medium transition-all duration-300 ${
                                activeTab === 'community'
                                    ? 'text-cyan-400 border-b-2 border-cyan-400'
                                    : 'text-gray-400 hover:text-white'
                            }`}
                        >
                            <i className="fas fa-users mr-2"></i>
                            Community
                        </button>
                    </div>

                    {/* Online Teachers (when teachers tab is active) */}
                    {activeTab === 'teachers' && (
                        <div className="p-3 border-b border-gray-700">
                            <h4 className="text-xs font-medium text-gray-400 mb-2 uppercase tracking-wide">
                                Available Teachers
                            </h4>
                            <div className="space-y-2">
                                {onlineTeachers.slice(0, 2).map((teacher) => (
                                    <div key={teacher.name} className="flex items-center">
                                        <div className="relative">
                                            <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-xs font-bold text-white mr-2">
                                                {teacher.avatar}
                                            </div>
                                            <div className={`absolute -bottom-1 -right-1 w-3 h-3 ${getStatusColor(teacher.status)} rounded-full border border-gray-800`}></div>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-xs font-medium text-white truncate">{teacher.name}</p>
                                            <p className="text-xs text-gray-400">{teacher.subject}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-3">
                        {messages[activeTab].map((msg) => (
                            <div key={msg.id} className={`flex ${msg.sender === currentUser.name ? 'justify-end' : 'justify-start'}`}>
                                <div className={`flex max-w-xs lg:max-w-md ${msg.sender === currentUser.name ? 'flex-row-reverse' : 'flex-row'}`}>
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                                        msg.sender === currentUser.name 
                                            ? 'bg-gradient-to-r from-blue-500 to-cyan-500 ml-2' 
                                            : msg.isTeacher 
                                                ? 'bg-gradient-to-r from-purple-500 to-pink-500 mr-2'
                                                : 'bg-gradient-to-r from-green-500 to-emerald-500 mr-2'
                                    }`}>
                                        {msg.avatar}
                                    </div>
                                    <div>
                                        <div className={`px-3 py-2 rounded-lg ${
                                            msg.sender === currentUser.name
                                                ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white'
                                                : 'glass-card text-gray-300'
                                        }`}>
                                            <p className="text-sm">{msg.message}</p>
                                        </div>
                                        <div className={`flex items-center mt-1 ${msg.sender === currentUser.name ? 'justify-end' : 'justify-start'}`}>
                                            <span className="text-xs text-gray-500">{msg.sender}</span>
                                            <span className="text-xs text-gray-500 ml-2">{msg.time}</span>
                                            {msg.isTeacher && (
                                                <i className="fas fa-certificate text-yellow-400 ml-1 text-xs" title="Verified Teacher"></i>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Message Input */}
                    <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-700">
                        <div className="flex space-x-2">
                            <input
                                type="text"
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                                placeholder={`Message ${activeTab === 'teachers' ? 'teachers' : 'community'}...`}
                                className="flex-1 px-3 py-2 glass-card rounded-lg text-white placeholder-gray-400 focus:outline-none search-glow transition-all duration-300 text-sm"
                            />
                            <button
                                type="submit"
                                disabled={!newMessage.trim()}
                                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover-scale transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <i className="fas fa-paper-plane"></i>
                            </button>
                        </div>
                        
                        {/* Quick Actions */}
                        <div className="flex space-x-2 mt-2">
                            <button
                                type="button"
                                className="px-2 py-1 glass-card rounded text-xs text-gray-400 hover:text-cyan-400 transition-colors duration-200"
                                onClick={() => setNewMessage('I need help with ')}
                            >
                                Need Help
                            </button>
                            <button
                                type="button"
                                className="px-2 py-1 glass-card rounded text-xs text-gray-400 hover:text-cyan-400 transition-colors duration-200"
                                onClick={() => setNewMessage('Can someone explain ')}
                            >
                                Explain
                            </button>
                            <button
                                type="button"
                                className="px-2 py-1 glass-card rounded text-xs text-gray-400 hover:text-cyan-400 transition-colors duration-200"
                                onClick={() => setNewMessage('Thank you! ')}
                            >
                                Thanks
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </>
    );
};