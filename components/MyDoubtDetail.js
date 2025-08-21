// My Doubt Detail Component - Edit and manage user's own doubts/solutions
const MyDoubtDetail = ({ item, type, onBack, currentUser }) => {
    // State management
    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState({
        title: item?.title || '',
        description: item?.description || item?.myAnswer || '',
        tags: item?.tags ? item.tags.join(', ') : ''
    });

    // Handle input changes
    const handleInputChange = (e) => {
        setEditData({
            ...editData,
            [e.target.name]: e.target.value
        });
    };

    // Save changes
    const handleSave = () => {
        setIsEditing(false);
        // In a real app, this would make an API call
        alert(`${type === 'doubt' ? 'Doubt' : 'Solution'} updated successfully! 🎉`);
    };

    // Delete item
    const handleDelete = () => {
        if (window.confirm(`Are you sure you want to delete this ${type}?`)) {
            // In a real app, this would make an API call
            alert(`${type === 'doubt' ? 'Doubt' : 'Solution'} deleted successfully!`);
            onBack();
        }
    };

    if (!item) {
        return (
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="text-center py-12">
                    <i className="fas fa-exclamation-triangle text-6xl text-gray-500 mb-4"></i>
                    <p className="text-gray-400 text-lg">Item not found</p>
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
                    Back to Profile
                </button>
            </div>

            {/* Main Content */}
            <div className="glass-card rounded-xl p-8 mb-6 slide-up">
                {/* Header */}
                <div className="flex justify-between items-start mb-6">
                    <div className="flex-1">
                        <div className="flex items-center mb-3">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium border ${
                                type === 'doubt' 
                                    ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' 
                                    : 'bg-green-500/20 text-green-400 border-green-500/30'
                            }`}>
                                <i className={`fas ${type === 'doubt' ? 'fa-question-circle' : 'fa-lightbulb'} mr-1`}></i>
                                My {type === 'doubt' ? 'Doubt' : 'Solution'}
                            </span>
                            {item.status === 'resolved' && (
                                <span className="ml-3 px-3 py-1 bg-green-500/20 text-green-400 text-sm rounded-full border border-green-500/30">
                                    <i className="fas fa-check mr-1"></i>
                                    Resolved
                                </span>
                            )}
                            {type === 'solution' && (
                                <span className="ml-3 px-3 py-1 bg-yellow-500/20 text-yellow-400 text-sm rounded-full border border-yellow-500/30">
                                    <i className="fas fa-trophy mr-1"></i>
                                    +{item.pointsEarned} points
                                </span>
                            )}
                        </div>
                        
                        {isEditing ? (
                            <input
                                type="text"
                                name="title"
                                value={editData.title}
                                onChange={handleInputChange}
                                className="text-3xl font-bold bg-transparent border-b-2 border-cyan-400 text-white placeholder-gray-400 focus:outline-none w-full mb-4"
                                placeholder="Enter title..."
                            />
                        ) : (
                            <h1 className="text-3xl font-bold text-white text-glow mb-4">{item.title}</h1>
                        )}
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="flex items-center space-x-3">
                        {isEditing ? (
                            <>
                                <button
                                    onClick={() => setIsEditing(false)}
                                    className="px-4 py-2 glass-card rounded-lg text-gray-300 hover:text-white transition-all duration-300"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSave}
                                    className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover-scale transition-all duration-300"
                                >
                                    <i className="fas fa-save mr-2"></i>
                                    Save
                                </button>
                            </>
                        ) : (
                            <>
                                <button
                                    onClick={() => setIsEditing(true)}
                                    className="px-4 py-2 btn-neon rounded-lg transition-all duration-300"
                                >
                                    <i className="fas fa-edit mr-2"></i>
                                    Edit
                                </button>
                                <button
                                    onClick={handleDelete}
                                    className="px-4 py-2 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg hover-scale transition-all duration-300"
                                >
                                    <i className="fas fa-trash mr-2"></i>
                                    Delete
                                </button>
                            </>
                        )}
                    </div>
                </div>

                {/* Author Info */}
                <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                        {currentUser.avatar}
                    </div>
                    <div>
                        <p className="text-white font-medium">{currentUser.name}</p>
                        <p className="text-gray-400 text-sm">
                            {type === 'doubt' ? 'Asked' : 'Answered'} {item.timeAgo}
                        </p>
                    </div>
                </div>

                {/* Original Question (for solutions) */}
                {type === 'solution' && (
                    <div className="mb-6 p-4 glass-card rounded-lg border-l-4 border-blue-500">
                        <h3 className="text-lg font-semibold text-white mb-2">
                            <i className="fas fa-question-circle text-blue-400 mr-2"></i>
                            Original Question
                        </h3>
                        <p className="text-gray-300">{item.originalQuestion}</p>
                    </div>
                )}

                {/* Content */}
                <div className="mb-6">
                    <h3 className="text-lg font-semibold text-white mb-3">
                        {type === 'doubt' ? 'Description' : 'My Answer'}
                    </h3>
                    {isEditing ? (
                        <textarea
                            name="description"
                            value={editData.description}
                            onChange={handleInputChange}
                            rows="8"
                            className="w-full px-4 py-3 glass-card rounded-lg text-white placeholder-gray-400 focus:outline-none search-glow transition-all duration-300"
                            placeholder={`Enter ${type === 'doubt' ? 'description' : 'answer'}...`}
                        />
                    ) : (
                        <div className="glass-card rounded-lg p-4">
                            <p className="text-gray-300 leading-relaxed whitespace-pre-line">
                                {type === 'doubt' ? item.description : item.myAnswer}
                            </p>
                        </div>
                    )}
                </div>

                {/* Tags (for doubts) */}
                {type === 'doubt' && (
                    <div className="mb-6">
                        <h3 className="text-lg font-semibold text-white mb-3">Tags</h3>
                        {isEditing ? (
                            <input
                                type="text"
                                name="tags"
                                value={editData.tags}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 glass-card rounded-lg text-white placeholder-gray-400 focus:outline-none search-glow transition-all duration-300"
                                placeholder="Enter tags separated by commas..."
                            />
                        ) : (
                            <div className="flex flex-wrap gap-2">
                                {item.tags && item.tags.map((tag, index) => {
                                    const colors = ['neon-blue', 'neon-green', 'neon-yellow', 'neon-purple'];
                                    return (
                                        <span key={index} className={`px-3 py-1 glass-card rounded-full text-sm font-medium ${colors[index % colors.length]}`}>
                                            #{tag}
                                        </span>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                )}

                {/* Stats */}
                <div className="flex justify-between items-center pt-6 border-t border-gray-600">
                    <div className="flex items-center space-x-6 text-sm text-gray-400">
                        <span><i className="fas fa-eye mr-1 neon-yellow"></i>{item.views || 0} views</span>
                        <span><i className="fas fa-thumbs-up mr-1 neon-blue"></i>{item.upvotes} upvotes</span>
                        {type === 'doubt' && (
                            <span><i className="fas fa-comment mr-1 neon-green"></i>{item.answers} answers</span>
                        )}
                    </div>
                    
                    <div className="flex items-center space-x-4">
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

            {/* Performance Metrics (for solutions) */}
            {type === 'solution' && (
                <div className="glass-card rounded-xl p-8 mb-6 slide-up delay-200">
                    <h2 className="text-2xl font-bold text-white text-glow mb-6">
                        <i className="fas fa-chart-bar neon-green mr-2"></i>
                        Performance Metrics
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-3 pulse-glow">
                                <i className="fas fa-trophy text-2xl text-white"></i>
                            </div>
                            <p className="text-2xl font-bold text-yellow-400">{item.pointsEarned}</p>
                            <p className="text-sm text-gray-400">Points Earned</p>
                        </div>
                        
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-3 pulse-glow">
                                <i className="fas fa-thumbs-up text-2xl text-white"></i>
                            </div>
                            <p className="text-2xl font-bold text-blue-400">{item.upvotes}</p>
                            <p className="text-sm text-gray-400">Upvotes Received</p>
                        </div>
                        
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-3 pulse-glow">
                                <i className="fas fa-check-circle text-2xl text-white"></i>
                            </div>
                            <p className="text-2xl font-bold text-green-400">Helpful</p>
                            <p className="text-sm text-gray-400">Community Rating</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Related Items */}
            <div className="glass-card rounded-xl p-8 slide-up delay-300">
                <h3 className="text-xl font-bold text-white text-glow mb-4">
                    <i className="fas fa-link neon-purple mr-2"></i>
                    Related {type === 'doubt' ? 'Doubts' : 'Solutions'}
                </h3>
                
                <div className="space-y-4">
                    {(type === 'doubt' ? sampleData.myDoubts : sampleData.mySolutions)
                        .filter(relatedItem => relatedItem.id !== item.id)
                        .slice(0, 3)
                        .map((relatedItem, index) => (
                            <div key={relatedItem.id} className={`glass-card rounded-lg p-4 hover-glow cursor-pointer delay-${(index + 1) * 100}`}>
                                <h4 className="text-white font-medium mb-2 hover:text-cyan-400 transition-colors duration-300">
                                    {relatedItem.title}
                                </h4>
                                <div className="flex justify-between items-center text-sm text-gray-400">
                                    <span>{relatedItem.timeAgo}</span>
                                    <div className="flex items-center space-x-3">
                                        <span><i className="fas fa-thumbs-up mr-1"></i>{relatedItem.upvotes}</span>
                                        {type === 'doubt' && (
                                            <span><i className="fas fa-comment mr-1"></i>{relatedItem.answers}</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                </div>
            </div>
        </div>
    );
};