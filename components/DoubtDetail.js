// Doubt Detail Component - Individual doubt view with answers and interactions
const DoubtDetail = ({ doubt, onBack, currentUser }) => {
    // State management
    const [answers, setAnswers] = useState([
        {
            id: 1,
            author: "Dr. Sarah Wilson",
            authorAvatar: "SW",
            content: "The quadratic formula is derived from completing the square method. Let me break it down step by step:\n\n1. Start with ax² + bx + c = 0\n2. Divide by 'a': x² + (b/a)x + c/a = 0\n3. Move constant to right: x² + (b/a)x = -c/a\n4. Complete the square by adding (b/2a)² to both sides\n5. Factor and solve for x\n\nThe discriminant (b²-4ac) tells us about the nature of roots:\n- If > 0: Two real roots\n- If = 0: One real root\n- If < 0: Complex roots",
            timeAgo: "2 hours ago",
            upvotes: 15,
            isAccepted: true,
            isUpvoted: false
        },
        {
            id: 2,
            author: "Mike Chen",
            authorAvatar: "MC",
            content: "Here's a practical example:\n\nSolve: 2x² + 5x - 3 = 0\n\nUsing the quadratic formula:\na = 2, b = 5, c = -3\n\nx = (-5 ± √(25 - 4(2)(-3))) / (2×2)\nx = (-5 ± √(25 + 24)) / 4\nx = (-5 ± √49) / 4\nx = (-5 ± 7) / 4\n\nSo x = 2/4 = 0.5 or x = -12/4 = -3\n\nAlways check your answers by substituting back!",
            timeAgo: "1 hour ago",
            upvotes: 8,
            isAccepted: false,
            isUpvoted: true
        }
    ]);
    const [newAnswer, setNewAnswer] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isUpvoted, setIsUpvoted] = useState(false);
    const [upvoteCount, setUpvoteCount] = useState(doubt?.upvotes || 0);

    // Handle answer submission
    const handleSubmitAnswer = (e) => {
        e.preventDefault();
        
        if (!newAnswer.trim()) {
            alert('Please write an answer before submitting.');
            return;
        }

        setIsSubmitting(true);
        
        // Simulate API call
        setTimeout(() => {
            const answer = {
                id: answers.length + 1,
                author: currentUser.name,
                authorAvatar: currentUser.avatar,
                content: newAnswer,
                timeAgo: "Just now",
                upvotes: 0,
                isAccepted: false,
                isUpvoted: false
            };
            
            setAnswers(prev => [...prev, answer]);
            setNewAnswer('');
            setIsSubmitting(false);
            
            // Show success message
            alert('Answer submitted successfully! 🎉');
        }, 1500);
    };

    // Handle upvote
    const handleUpvote = () => {
        setIsUpvoted(!isUpvoted);
        setUpvoteCount(prev => isUpvoted ? prev - 1 : prev + 1);
    };

    // Handle answer upvote
    const handleAnswerUpvote = (answerId) => {
        setAnswers(prev => prev.map(answer => 
            answer.id === answerId 
                ? { 
                    ...answer, 
                    upvotes: answer.isUpvoted ? answer.upvotes - 1 : answer.upvotes + 1,
                    isUpvoted: !answer.isUpvoted 
                }
                : answer
        ));
    };

    // Get difficulty color
    const getDifficultyColor = (difficulty) => {
        switch (difficulty) {
            case 'Easy': return 'text-green-400 bg-green-500/20 border-green-500/30';
            case 'Medium': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
            case 'Hard': return 'text-red-400 bg-red-500/20 border-red-500/30';
            default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
        }
    };

    if (!doubt) {
        return (
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="text-center py-12">
                    <i className="fas fa-exclamation-triangle text-6xl text-gray-500 mb-4"></i>
                    <p className="text-gray-400 text-lg">Doubt not found</p>
                    <button
                        onClick={onBack}
                        className="mt-4 btn-neon px-6 py-2 rounded-lg"
                    >
                        Go Back
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Back Button */}
            <div className="mb-6 fade-in">
                <button
                    onClick={onBack}
                    className="flex items-center neon-blue hover:text-cyan-300 transition-colors duration-300 btn-neon px-4 py-2 rounded-lg"
                >
                    <i className="fas fa-arrow-left mr-2"></i>
                    Back to Dashboard
                </button>
            </div>

            {/* Doubt Header */}
            <div className="glass-card rounded-xl p-8 mb-6 slide-up">
                <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                        <div className="flex items-center mb-3">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getDifficultyColor(doubt.difficulty)} mr-3`}>
                                {doubt.difficulty}
                            </span>
                            <span className="px-3 py-1 bg-blue-500/20 text-blue-400 text-sm rounded-full border border-blue-500/30">
                                {doubt.subject}
                            </span>
                            {doubt.isResolved && (
                                <span className="ml-3 px-3 py-1 bg-green-500/20 text-green-400 text-sm rounded-full border border-green-500/30">
                                    <i className="fas fa-check mr-1"></i>
                                    Resolved
                                </span>
                            )}
                        </div>
                        <h1 className="text-3xl font-bold text-white text-glow mb-4">{doubt.title}</h1>
                    </div>
                </div>

                {/* Author Info */}
                <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                        {doubt.authorAvatar}
                    </div>
                    <div>
                        <p className="text-white font-medium">{doubt.author}</p>
                        <p className="text-gray-400 text-sm">Asked {doubt.timeAgo}</p>
                    </div>
                </div>

                {/* Doubt Description */}
                <div className="mb-6">
                    <p className="text-gray-300 leading-relaxed whitespace-pre-line">{doubt.description}</p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                    {doubt.tags.map((tag, index) => {
                        const colors = ['neon-blue', 'neon-green', 'neon-yellow', 'neon-purple'];
                        return (
                            <span key={index} className={`px-3 py-1 glass-card rounded-full text-sm font-medium ${colors[index % colors.length]}`}>
                                #{tag}
                            </span>
                        );
                    })}
                </div>

                {/* Stats and Actions */}
                <div className="flex justify-between items-center pt-4 border-t border-gray-600">
                    <div className="flex items-center space-x-6 text-sm text-gray-400">
                        <span><i className="fas fa-eye mr-1 neon-yellow"></i>{doubt.views} views</span>
                        <span><i className="fas fa-comment mr-1 neon-green"></i>{answers.length} answers</span>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                        <button 
                            onClick={handleUpvote}
                            className={`flex items-center px-4 py-2 rounded-lg transition-all duration-300 ${
                                isUpvoted 
                                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' 
                                    : 'text-gray-400 hover:text-cyan-400 glass-card'
                            }`}
                        >
                            <i className="fas fa-thumbs-up mr-2"></i>
                            {upvoteCount}
                        </button>
                        <button className="flex items-center text-gray-400 hover:text-purple-400 transition-colors duration-300 px-4 py-2 glass-card rounded-lg">
                            <i className="fas fa-share mr-2"></i>
                            Share
                        </button>
                        <button className="flex items-center text-gray-400 hover:text-yellow-400 transition-colors duration-300 px-4 py-2 glass-card rounded-lg">
                            <i className="fas fa-bookmark mr-2"></i>
                            Save
                        </button>
                    </div>
                </div>
            </div>

            {/* Answers Section */}
            <div className="glass-card rounded-xl p-8 mb-6 slide-up delay-200">
                <h2 className="text-2xl font-bold text-white text-glow mb-6">
                    <i className="fas fa-comments neon-blue mr-2"></i>
                    Answers ({answers.length})
                </h2>

                {answers.length > 0 ? (
                    <div className="space-y-6">
                        {answers.map((answer, index) => (
                            <div key={answer.id} className={`glass-card rounded-lg p-6 ${answer.isAccepted ? 'border-l-4 border-green-500' : ''}`}>
                                {answer.isAccepted && (
                                    <div className="flex items-center mb-3">
                                        <i className="fas fa-check-circle text-green-400 mr-2"></i>
                                        <span className="text-green-400 text-sm font-medium">Accepted Answer</span>
                                    </div>
                                )}
                                
                                <div className="flex items-start mb-4">
                                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                                        {answer.authorAvatar}
                                    </div>
                                    <div>
                                        <p className="text-white font-medium">{answer.author}</p>
                                        <p className="text-gray-400 text-sm">{answer.timeAgo}</p>
                                    </div>
                                </div>
                                
                                <div className="mb-4">
                                    <p className="text-gray-300 leading-relaxed whitespace-pre-line">{answer.content}</p>
                                </div>
                                
                                <div className="flex items-center justify-between">
                                    <button 
                                        onClick={() => handleAnswerUpvote(answer.id)}
                                        className={`flex items-center px-3 py-1 rounded-lg text-sm transition-all duration-300 ${
                                            answer.isUpvoted 
                                                ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' 
                                                : 'text-gray-400 hover:text-cyan-400'
                                        }`}
                                    >
                                        <i className="fas fa-thumbs-up mr-1"></i>
                                        {answer.upvotes}
                                    </button>
                                    
                                    <div className="flex items-center space-x-2">
                                        <button className="text-gray-400 hover:text-blue-400 transition-colors duration-300 text-sm">
                                            <i className="fas fa-reply mr-1"></i>
                                            Reply
                                        </button>
                                        <button className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 text-sm">
                                            <i className="fas fa-flag mr-1"></i>
                                            Report
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-8">
                        <i className="fas fa-comments text-4xl text-gray-500 mb-4"></i>
                        <p className="text-gray-400">No answers yet. Be the first to help!</p>
                    </div>
                )}
            </div>

            {/* Answer Form */}
            <div className="glass-card rounded-xl p-8 slide-up delay-300">
                <h3 className="text-xl font-bold text-white text-glow mb-4">
                    <i className="fas fa-pen neon-green mr-2"></i>
                    Your Answer
                </h3>
                
                <form onSubmit={handleSubmitAnswer}>
                    <div className="mb-4">
                        <textarea
                            value={newAnswer}
                            onChange={(e) => setNewAnswer(e.target.value)}
                            rows="6"
                            placeholder="Write your answer here... Be detailed and helpful!"
                            className="w-full px-4 py-3 glass-card rounded-lg text-white placeholder-gray-400 focus:outline-none search-glow transition-all duration-300"
                        ></textarea>
                    </div>
                    
                    <div className="flex justify-between items-center">
                        <div className="text-sm text-gray-400">
                            <i className="fas fa-info-circle mr-1"></i>
                            Be respectful and provide helpful, accurate information
                        </div>
                        
                        <button
                            type="submit"
                            disabled={isSubmitting || !newAnswer.trim()}
                            className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover-scale pulse-glow transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? (
                                <>
                                    <i className="fas fa-spinner fa-spin mr-2"></i>
                                    Submitting...
                                </>
                            ) : (
                                <>
                                    <i className="fas fa-paper-plane mr-2"></i>
                                    Submit Answer
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};