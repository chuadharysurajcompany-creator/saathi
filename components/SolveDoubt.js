// Solve Doubt Component - Browse and answer open doubts
const SolveDoubt = ({ onDoubtClick, currentUser }) => {
    // State management
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedSubject, setSelectedSubject] = useState('All');
    const [selectedDifficulty, setSelectedDifficulty] = useState('All');
    const [sortBy, setSortBy] = useState('recent');
    const [filteredDoubts, setFilteredDoubts] = useState([]);

    // Filter options
    const subjects = ['All', ...sampleData.subjects.map(s => s.name)];
    const difficulties = ['All', 'Easy', 'Medium', 'Hard'];
    const sortOptions = [
        { value: 'recent', label: 'Most Recent' },
        { value: 'urgent', label: 'Most Urgent' },
        { value: 'popular', label: 'Most Popular' },
        { value: 'unanswered', label: 'Unanswered Only' }
    ];

    // Filter and search logic
    useEffect(() => {
        let filtered = [...sampleData.doubts];
        
        // Apply subject filter
        if (selectedSubject !== 'All') {
            filtered = filtered.filter(doubt => doubt.subject === selectedSubject);
        }
        
        // Apply difficulty filter
        if (selectedDifficulty !== 'All') {
            filtered = filtered.filter(doubt => doubt.difficulty === selectedDifficulty);
        }
        
        // Apply search term
        if (searchTerm) {
            filtered = filtered.filter(doubt => 
                doubt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                doubt.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                doubt.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
            );
        }
        
        // Apply sorting
        switch (sortBy) {
            case 'urgent':
                filtered.sort((a, b) => a.answers - b.answers);
                break;
            case 'popular':
                filtered.sort((a, b) => b.upvotes - a.upvotes);
                break;
            case 'unanswered':
                filtered = filtered.filter(doubt => doubt.answers === 0);
                break;
            case 'recent':
            default:
                // Keep original order
                break;
        }
        
        setFilteredDoubts(filtered);
    }, [searchTerm, selectedSubject, selectedDifficulty, sortBy]);

    // Get subject icon and color
    const getSubjectInfo = (subjectName) => {
        const subject = sampleData.subjects.find(s => s.name === subjectName);
        return subject || { icon: 'fas fa-book', color: 'neon-blue' };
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

    // Doubt Card Component
    const DoubtCard = ({ doubt, delay }) => {
        const subjectInfo = getSubjectInfo(doubt.subject);
        const getTagColor = (index) => {
            const colors = ['neon-blue', 'neon-green', 'neon-yellow', 'neon-purple'];
            return colors[index % colors.length];
        };

        return (
            <div 
                className={`glass-card rounded-xl p-6 mb-6 hover-glow cursor-pointer transition-all duration-300 ${delay} group`}
                onClick={() => onDoubtClick(doubt)}
            >
                {/* Header */}
                <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center">
                        <div className={`p-3 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-cyan-500/30 mr-4 group-hover:scale-110 transition-transform duration-300`}>
                            <i className={`${subjectInfo.icon} text-lg ${subjectInfo.color}`}></i>
                        </div>
                        <div>
                            <div className="flex items-center mb-1">
                                <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getDifficultyColor(doubt.difficulty)} mr-2`}>
                                    {doubt.difficulty}
                                </span>
                                <span className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full border border-blue-500/30">
                                    {doubt.subject}
                                </span>
                                {doubt.answers === 0 && (
                                    <span className="ml-2 px-2 py-1 bg-orange-500/20 text-orange-400 text-xs rounded-full border border-orange-500/30 pulse-glow">
                                        <i className="fas fa-exclamation mr-1"></i>
                                        Needs Help
                                    </span>
                                )}
                            </div>
                            <h3 className="text-lg font-semibold text-white text-glow group-hover:text-cyan-400 transition-colors duration-300">
                                {doubt.title}
                            </h3>
                        </div>
                    </div>
                    
                    {/* Points Badge */}
                    <div className="text-center">
                        <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-lg px-3 py-2">
                            <div className="text-yellow-400 font-bold text-lg">
                                {doubt.difficulty === 'Easy' ? '5' : doubt.difficulty === 'Medium' ? '10' : '15'}
                            </div>
                            <div className="text-xs text-gray-400">points</div>
                        </div>
                    </div>
                </div>
                
                {/* Description */}
                <p className="text-gray-300 mb-4 line-clamp-2">{doubt.description}</p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                    {doubt.tags.slice(0, 4).map((tag, index) => (
                        <span key={index} className={`px-2 py-1 glass-card rounded-full text-xs font-medium ${getTagColor(index)}`}>
                            #{tag}
                        </span>
                    ))}
                    {doubt.tags.length > 4 && (
                        <span className="px-2 py-1 glass-card rounded-full text-xs text-gray-400">
                            +{doubt.tags.length - 4} more
                        </span>
                    )}
                </div>
                
                {/* Footer */}
                <div className="flex justify-between items-center text-sm text-gray-400 pt-4 border-t border-gray-600">
                    <div className="flex items-center space-x-4">
                        <div className="flex items-center">
                            <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-xs font-bold text-white mr-2">
                                {doubt.authorAvatar}
                            </div>
                            <span>{doubt.author}</span>
                        </div>
                        <span><i className="fas fa-clock mr-1 neon-green"></i>{doubt.timeAgo}</span>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                        <span className="flex items-center">
                            <i className="fas fa-eye mr-1 neon-yellow"></i>
                            {doubt.views}
                        </span>
                        <span className="flex items-center">
                            <i className="fas fa-thumbs-up mr-1 neon-blue"></i>
                            {doubt.upvotes}
                        </span>
                        <span className="flex items-center">
                            <i className="fas fa-comment mr-1 neon-purple"></i>
                            {doubt.answers}
                        </span>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header */}
            <div className="mb-8 fade-in">
                <h1 className="text-4xl font-bold text-white text-glow mb-2">Solve Doubts</h1>
                <p className="text-gray-300 text-lg">Help fellow students and earn points by solving their doubts</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="glass-card rounded-xl p-6 hover-glow delay-100">
                    <div className="flex items-center">
                        <div className="p-3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 mr-4">
                            <i className="fas fa-question-circle text-xl text-white"></i>
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">Available Doubts</p>
                            <p className="text-2xl font-bold text-white">{sampleData.doubts.length}</p>
                        </div>
                    </div>
                </div>
                
                <div className="glass-card rounded-xl p-6 hover-glow delay-200">
                    <div className="flex items-center">
                        <div className="p-3 rounded-full bg-gradient-to-r from-orange-500 to-red-500 mr-4">
                            <i className="fas fa-exclamation-triangle text-xl text-white"></i>
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">Unanswered</p>
                            <p className="text-2xl font-bold text-white">
                                {sampleData.doubts.filter(d => d.answers === 0).length}
                            </p>
                        </div>
                    </div>
                </div>
                
                <div className="glass-card rounded-xl p-6 hover-glow delay-300">
                    <div className="flex items-center">
                        <div className="p-3 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 mr-4">
                            <i className="fas fa-check-circle text-xl text-white"></i>
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">You Solved</p>
                            <p className="text-2xl font-bold text-white">{currentUser.stats.doubtsSolved}</p>
                        </div>
                    </div>
                </div>
                
                <div className="glass-card rounded-xl p-6 hover-glow delay-400">
                    <div className="flex items-center">
                        <div className="p-3 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 mr-4">
                            <i className="fas fa-trophy text-xl text-white"></i>
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">Points Earned</p>
                            <p className="text-2xl font-bold text-white">{currentUser.stats.pointsEarned}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filters and Search */}
            <div className="glass-card rounded-xl p-6 mb-8 slide-in-left">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {/* Search */}
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <i className="fas fa-search neon-blue"></i>
                        </div>
                        <input
                            type="text"
                            placeholder="Search doubts..."
                            className="block w-full pl-10 pr-3 py-2 glass-card rounded-lg text-white placeholder-gray-400 focus:outline-none search-glow transition-all duration-300"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    
                    {/* Subject Filter */}
                    <select
                        value={selectedSubject}
                        onChange={(e) => setSelectedSubject(e.target.value)}
                        className="px-3 py-2 glass-card rounded-lg text-white bg-transparent focus:outline-none search-glow transition-all duration-300"
                    >
                        {subjects.map(subject => (
                            <option key={subject} value={subject} className="bg-gray-800">
                                {subject}
                            </option>
                        ))}
                    </select>
                    
                    {/* Difficulty Filter */}
                    <select
                        value={selectedDifficulty}
                        onChange={(e) => setSelectedDifficulty(e.target.value)}
                        className="px-3 py-2 glass-card rounded-lg text-white bg-transparent focus:outline-none search-glow transition-all duration-300"
                    >
                        {difficulties.map(difficulty => (
                            <option key={difficulty} value={difficulty} className="bg-gray-800">
                                {difficulty} {difficulty !== 'All' ? 'Level' : ''}
                            </option>
                        ))}
                    </select>
                    
                    {/* Sort */}
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="px-3 py-2 glass-card rounded-lg text-white bg-transparent focus:outline-none search-glow transition-all duration-300"
                    >
                        {sortOptions.map(option => (
                            <option key={option.value} value={option.value} className="bg-gray-800">
                                {option.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Results Header */}
            <div className="flex justify-between items-center mb-6 slide-in-right">
                <h2 className="text-2xl font-bold text-white text-glow">
                    Available Doubts ({filteredDoubts.length})
                </h2>
                <div className="text-sm text-gray-400">
                    Earn points by helping others learn
                </div>
            </div>

            {/* Doubts List */}
            <div className="slide-up">
                {filteredDoubts.length > 0 ? (
                    <div>
                        {filteredDoubts.map((doubt, index) => (
                            <DoubtCard 
                                key={doubt.id} 
                                doubt={doubt} 
                                delay={`delay-${(index + 1) * 100}`} 
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12 glass-card rounded-xl">
                        <i className="fas fa-search text-6xl text-gray-500 mb-4 neon-blue"></i>
                        <p className="text-gray-400 text-lg mb-2">No doubts found matching your criteria.</p>
                        <p className="text-gray-500">Try adjusting your filters or search terms.</p>
                    </div>
                )}
            </div>

            {/* Help Section */}
            <div className="mt-12 glass-card rounded-xl p-6 slide-up delay-500">
                <h3 className="text-xl font-semibold text-white text-glow mb-4">
                    <i className="fas fa-lightbulb neon-yellow mr-2"></i>
                    Tips for Solving Doubts
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-400">
                    <div>
                        <p className="mb-2">• <strong className="text-white">Be Clear:</strong> Provide step-by-step explanations</p>
                        <p className="mb-2">• <strong className="text-white">Use Examples:</strong> Include practical examples when possible</p>
                        <p className="mb-2">• <strong className="text-white">Be Patient:</strong> Remember everyone learns at their own pace</p>
                    </div>
                    <div>
                        <p className="mb-2">• <strong className="text-white">Stay Accurate:</strong> Double-check your answers before submitting</p>
                        <p className="mb-2">• <strong className="text-white">Be Respectful:</strong> Maintain a positive and encouraging tone</p>
                        <p className="mb-2">• <strong className="text-white">Earn Points:</strong> Get rewarded for helpful contributions</p>
                    </div>
                </div>
            </div>
        </div>
    );
};