// Dashboard Component - Main feed with doubts, search, and statistics
const Dashboard = ({ onDoubtClick, currentUser }) => {
    // State for search and filtering
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedFilter, setSelectedFilter] = useState('All');
    const [filteredDoubts, setFilteredDoubts] = useState(sampleData.doubts);
    const [sortBy, setSortBy] = useState('recent');

    // Available filters
    const filters = ['All', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'English', 'History', 'Economics'];
    const sortOptions = [
        { value: 'recent', label: 'Most Recent' },
        { value: 'popular', label: 'Most Popular' },
        { value: 'unanswered', label: 'Unanswered' }
    ];

    // Filter and search logic
    useEffect(() => {
        let filtered = [...sampleData.doubts];
        
        // Apply subject filter
        if (selectedFilter !== 'All') {
            filtered = filtered.filter(doubt => doubt.subject === selectedFilter);
        }
        
        // Apply search term
        if (searchTerm) {
            filtered = filtered.filter(doubt => 
                doubt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                doubt.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                doubt.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())) ||
                doubt.author.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }
        
        // Apply sorting
        switch (sortBy) {
            case 'popular':
                filtered.sort((a, b) => b.upvotes - a.upvotes);
                break;
            case 'unanswered':
                filtered = filtered.filter(doubt => doubt.answers === 0);
                break;
            case 'recent':
            default:
                // Keep original order (most recent first)
                break;
        }
        
        setFilteredDoubts(filtered);
    }, [searchTerm, selectedFilter, sortBy]);

    // Statistics Card Component
    const StatCard = ({ icon, title, value, color, delay, subtitle }) => (
        <div className={`glass-card rounded-xl p-6 hover-glow float ${delay}`}>
            <div className="flex items-center">
                <div className={`p-4 rounded-full bg-gradient-to-r ${color} mr-4 pulse-glow`}>
                    <i className={`${icon} text-2xl text-white`}></i>
                </div>
                <div>
                    <p className="text-sm font-medium text-gray-400">{title}</p>
                    <p className="text-3xl font-bold text-white text-glow">{value}</p>
                    {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
                </div>
            </div>
        </div>
    );

    // Doubt Card Component
    const DoubtCard = ({ doubt, delay }) => {
        const getTagColor = (index) => {
            const colors = ['neon-blue', 'neon-green', 'neon-yellow', 'neon-purple'];
            return colors[index % colors.length];
        };

        const getDifficultyColor = (difficulty) => {
            switch (difficulty) {
                case 'Easy': return 'text-green-400';
                case 'Medium': return 'text-yellow-400';
                case 'Hard': return 'text-red-400';
                default: return 'text-gray-400';
            }
        };

        return (
            <div 
                className={`glass-card rounded-xl p-6 mb-6 hover-glow border-l-4 border-neon-blue cursor-pointer transition-all duration-300 ${delay}`}
                onClick={() => onDoubtClick(doubt)}
            >
                <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                        <div className="flex items-center mb-2">
                            <h3 className="text-xl font-semibold text-white text-glow hover:text-cyan-400 transition-colors duration-300 flex-1">
                                {doubt.title}
                            </h3>
                            {doubt.isResolved && (
                                <span className="ml-2 px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full border border-green-500/30">
                                    <i className="fas fa-check mr-1"></i>
                                    Resolved
                                </span>
                            )}
                        </div>
                        <div className="flex items-center text-sm text-gray-400 mb-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(doubt.difficulty)} bg-gray-800`}>
                                {doubt.difficulty}
                            </span>
                            <span className="ml-2 px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full">
                                {doubt.subject}
                            </span>
                        </div>
                    </div>
                </div>
                
                <p className="text-gray-300 mb-4 line-clamp-2">{doubt.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                    {doubt.tags.map((tag, index) => (
                        <span key={index} className={`px-3 py-1 glass-card rounded-full text-xs font-medium ${getTagColor(index)}`}>
                            #{tag}
                        </span>
                    ))}
                </div>
                
                <div className="flex justify-between items-center text-sm text-gray-400">
                    <div className="flex items-center space-x-4">
                        <div className="flex items-center">
                            <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-xs font-bold text-white mr-2">
                                {doubt.authorAvatar}
                            </div>
                            <span>{doubt.author}</span>
                        </div>
                        <span><i className="fas fa-clock mr-1 neon-green"></i>{doubt.timeAgo}</span>
                        <span><i className="fas fa-eye mr-1 neon-yellow"></i>{doubt.views} views</span>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                        <button 
                            className="flex items-center text-gray-400 hover:text-cyan-400 transition-colors duration-300"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <i className="fas fa-thumbs-up mr-1"></i>
                            {doubt.upvotes}
                        </button>
                        <button 
                            className="flex items-center text-gray-400 hover:text-green-400 transition-colors duration-300"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <i className="fas fa-comment mr-1"></i>
                            {doubt.answers}
                        </button>
                        <button 
                            className="flex items-center text-gray-400 hover:text-purple-400 transition-colors duration-300"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <i className="fas fa-share mr-1"></i>
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Welcome Section */}
            <div className="mb-8 fade-in">
                <h1 className="text-4xl font-bold text-white text-glow mb-2">
                    Welcome back, <span className="neon-blue">{currentUser.name}</span>!
                </h1>
                <p className="text-gray-300 text-lg">Ready to solve some doubts today?</p>
            </div>

            {/* Search and Filter Section */}
            <div className="mb-8 slide-in-left">
                <div className="flex flex-col md:flex-row gap-4 items-center">
                    {/* Search Bar */}
                    <div className="relative flex-1 max-w-md">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <i className="fas fa-search neon-blue"></i>
                        </div>
                        <input
                            type="text"
                            placeholder="Search doubts, topics, or authors..."
                            className="block w-full pl-12 pr-4 py-3 glass-card rounded-xl text-white placeholder-gray-400 focus:outline-none search-glow transition-all duration-300"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    
                    {/* Sort Dropdown */}
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="px-4 py-3 glass-card rounded-xl text-white bg-transparent focus:outline-none search-glow transition-all duration-300"
                    >
                        {sortOptions.map(option => (
                            <option key={option.value} value={option.value} className="bg-gray-800">
                                {option.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Filter Buttons */}
            <div className="mb-8 slide-in-right">
                <div className="flex flex-wrap gap-3">
                    {filters.map((filter, index) => (
                        <button
                            key={filter}
                            onClick={() => setSelectedFilter(filter)}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                                selectedFilter === filter
                                    ? 'bg-gradient-to-r from-blue-500/30 to-cyan-500/30 text-cyan-400 border border-cyan-500/50 pulse-glow'
                                    : 'glass-card text-gray-300 hover:text-cyan-400 hover:border-cyan-500/30'
                            } delay-${index * 100}`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard
                    icon="fas fa-question-circle"
                    title="Doubts Asked"
                    value={currentUser.stats.doubtsAsked}
                    color="from-blue-500 to-cyan-500"
                    delay="delay-100"
                    subtitle="This month"
                />
                <StatCard
                    icon="fas fa-check-circle"
                    title="Doubts Solved"
                    value={currentUser.stats.doubtsSolved}
                    color="from-green-500 to-emerald-500"
                    delay="delay-200"
                    subtitle={`${currentUser.stats.successRate}% success rate`}
                />
                <StatCard
                    icon="fas fa-trophy"
                    title="Points Earned"
                    value={currentUser.stats.pointsEarned}
                    color="from-yellow-500 to-orange-500"
                    delay="delay-300"
                    subtitle={`${currentUser.stats.streak} day streak`}
                />
                <StatCard
                    icon="fas fa-medal"
                    title="Current Rank"
                    value={`#${currentUser.stats.currentRank}`}
                    color="from-purple-500 to-pink-500"
                    delay="delay-400"
                    subtitle="Global ranking"
                />
            </div>

            {/* Recent Doubts */}
            <div className="slide-up">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-3xl font-bold text-white text-glow">
                        {selectedFilter === 'All' ? 'Recent Doubts' : `${selectedFilter} Doubts`}
                    </h2>
                    <div className="text-sm text-gray-400">
                        {filteredDoubts.length} doubt{filteredDoubts.length !== 1 ? 's' : ''} found
                    </div>
                </div>
                
                {filteredDoubts.length > 0 ? (
                    <div>
                        {filteredDoubts.map((doubt, index) => (
                            <DoubtCard key={doubt.id} doubt={doubt} delay={`delay-${(index + 1) * 100}`} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12 glass-card rounded-xl">
                        <i className="fas fa-search text-6xl text-gray-500 mb-4 neon-blue"></i>
                        <p className="text-gray-400 text-lg mb-2">No doubts found matching your criteria.</p>
                        <p className="text-gray-500">Try adjusting your search terms or filters.</p>
                    </div>
                )}
            </div>
        </div>
    );
};