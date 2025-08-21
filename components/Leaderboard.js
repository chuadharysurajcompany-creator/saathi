// Leaderboard Component - Display rankings and user statistics
const Leaderboard = ({ currentUser }) => {
    // State for leaderboard filters
    const [timeFilter, setTimeFilter] = useState('all-time');
    const [categoryFilter, setCategoryFilter] = useState('overall');
    
    // Filter options
    const timeFilters = [
        { value: 'all-time', label: 'All Time' },
        { value: 'this-month', label: 'This Month' },
        { value: 'this-week', label: 'This Week' }
    ];
    
    const categoryFilters = [
        { value: 'overall', label: 'Overall' },
        { value: 'mathematics', label: 'Mathematics' },
        { value: 'physics', label: 'Physics' },
        { value: 'chemistry', label: 'Chemistry' },
        { value: 'biology', label: 'Biology' },
        { value: 'computer-science', label: 'Computer Science' }
    ];

    // Get rank badge color and icon
    const getRankBadgeColor = (rank) => {
        switch (rank) {
            case 1: return { color: 'from-yellow-500 to-orange-500', icon: 'fas fa-crown' };
            case 2: return { color: 'from-gray-400 to-gray-600', icon: 'fas fa-medal' };
            case 3: return { color: 'from-orange-600 to-red-600', icon: 'fas fa-medal' };
            default: return { color: 'from-blue-500 to-cyan-500', icon: 'fas fa-user' };
        }
    };

    // Get badge color based on badge name
    const getBadgeColor = (badge) => {
        switch (badge) {
            case 'Expert': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
            case 'Scholar': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
            case 'Helper': return 'bg-green-500/20 text-green-400 border-green-500/30';
            case 'Novice': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
            default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
        }
    };

    // Stats Card Component
    const StatCard = ({ icon, title, value, subtitle, color, delay }) => (
        <div className={`glass-card rounded-xl p-6 hover-glow ${delay}`}>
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

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header */}
            <div className="mb-8 fade-in">
                <h1 className="text-4xl font-bold text-white text-glow mb-2">Leaderboard</h1>
                <p className="text-gray-300 text-lg">Top contributors in our learning community</p>
            </div>

            {/* Current User Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <StatCard
                    icon="fas fa-medal"
                    title="Your Rank"
                    value={`#${currentUser.stats.currentRank}`}
                    subtitle="Global ranking"
                    color="from-purple-500 to-pink-500"
                    delay="delay-100"
                />
                <StatCard
                    icon="fas fa-trophy"
                    title="Points"
                    value={currentUser.stats.pointsEarned}
                    subtitle={`${currentUser.stats.streak} day streak`}
                    color="from-yellow-500 to-orange-500"
                    delay="delay-200"
                />
                <StatCard
                    icon="fas fa-check-circle"
                    title="Solved"
                    value={currentUser.stats.doubtsSolved}
                    subtitle={`${currentUser.stats.successRate}% success rate`}
                    color="from-green-500 to-emerald-500"
                    delay="delay-300"
                />
                <StatCard
                    icon="fas fa-question-circle"
                    title="Asked"
                    value={currentUser.stats.doubtsAsked}
                    subtitle="This month"
                    color="from-blue-500 to-cyan-500"
                    delay="delay-400"
                />
            </div>

            {/* Filters */}
            <div className="glass-card rounded-xl p-6 mb-8 slide-in-left">
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <label className="text-sm font-medium text-gray-300">Time Period:</label>
                        <select
                            value={timeFilter}
                            onChange={(e) => setTimeFilter(e.target.value)}
                            className="px-4 py-2 glass-card rounded-lg text-white bg-transparent focus:outline-none search-glow transition-all duration-300"
                        >
                            {timeFilters.map(filter => (
                                <option key={filter.value} value={filter.value} className="bg-gray-800">
                                    {filter.label}
                                </option>
                            ))}
                        </select>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                        <label className="text-sm font-medium text-gray-300">Category:</label>
                        <select
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                            className="px-4 py-2 glass-card rounded-lg text-white bg-transparent focus:outline-none search-glow transition-all duration-300"
                        >
                            {categoryFilters.map(filter => (
                                <option key={filter.value} value={filter.value} className="bg-gray-800">
                                    {filter.label}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Top 3 Podium */}
            <div className="mb-8 slide-in-right">
                <h2 className="text-2xl font-bold text-white text-glow mb-6 text-center">Top Contributors</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {sampleData.leaderboard.slice(0, 3).map((user, index) => {
                        const rankInfo = getRankBadgeColor(user.rank);
                        return (
                            <div key={user.id} className={`glass-card rounded-xl p-6 text-center hover-glow delay-${(index + 1) * 100} ${user.rank === 1 ? 'border-2 border-yellow-500/50' : ''}`}>
                                <div className={`w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r ${rankInfo.color} flex items-center justify-center pulse-glow`}>
                                    <i className={`${rankInfo.icon} text-2xl text-white`}></i>
                                </div>
                                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-xl font-bold text-white">
                                    {user.avatar}
                                </div>
                                <h3 className="text-xl font-bold text-white text-glow mb-2">{user.name}</h3>
                                <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium border ${getBadgeColor(user.badge)} mb-3`}>
                                    {user.badge}
                                </div>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-gray-400">Points:</span>
                                        <span className="text-yellow-400 font-bold">{user.points}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-400">Solved:</span>
                                        <span className="text-green-400 font-bold">{user.doubtsSolved}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-400">Success Rate:</span>
                                        <span className="text-blue-400 font-bold">{user.successRate}%</span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Full Leaderboard Table */}
            <div className="glass-card rounded-xl overflow-hidden slide-up">
                <div className="px-6 py-4 border-b border-gray-600">
                    <h3 className="text-xl font-bold text-white text-glow">Complete Rankings</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                    Rank
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                    User
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                    Points
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                    Doubts Solved
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                    Success Rate
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                    Badge
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700">
                            {sampleData.leaderboard.map((user, index) => {
                                const rankInfo = getRankBadgeColor(user.rank);
                                const isCurrentUser = user.name === currentUser.name;
                                return (
                                    <tr key={user.id} className={`hover:bg-white/5 transition-colors duration-300 delay-${(index + 1) * 50} ${isCurrentUser ? 'bg-blue-500/10 border-l-4 border-blue-500' : ''}`}>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className={`w-10 h-10 rounded-full bg-gradient-to-r ${rankInfo.color} text-white flex items-center justify-center font-bold pulse-glow`}>
                                                {user.rank <= 3 ? (
                                                    <i className={rankInfo.icon}></i>
                                                ) : (
                                                    user.rank
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                                                    {user.avatar}
                                                </div>
                                                <div>
                                                    <div className={`text-sm font-medium ${isCurrentUser ? 'text-cyan-400' : 'text-white'}`}>
                                                        {user.name}
                                                        {isCurrentUser && <span className="ml-2 text-xs text-cyan-400">(You)</span>}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-bold text-yellow-400">{user.points}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-bold text-green-400">{user.doubtsSolved}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="text-sm font-bold text-blue-400 mr-2">{user.successRate}%</div>
                                                <div className="w-16 bg-gray-700 rounded-full h-2">
                                                    <div 
                                                        className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all duration-300"
                                                        style={{ width: `${user.successRate}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getBadgeColor(user.badge)}`}>
                                                {user.badge}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Achievement Badges Info */}
            <div className="mt-8 glass-card rounded-xl p-6 slide-up delay-300">
                <h3 className="text-xl font-bold text-white text-glow mb-4">
                    <i className="fas fa-medal neon-yellow mr-2"></i>
                    Achievement Badges
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="text-center">
                        <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
                            <i className="fas fa-crown text-purple-400"></i>
                        </div>
                        <h4 className="text-purple-400 font-medium">Expert</h4>
                        <p className="text-xs text-gray-400">500+ points, 90%+ success rate</p>
                    </div>
                    <div className="text-center">
                        <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
                            <i className="fas fa-graduation-cap text-blue-400"></i>
                        </div>
                        <h4 className="text-blue-400 font-medium">Scholar</h4>
                        <p className="text-xs text-gray-400">200+ points, 80%+ success rate</p>
                    </div>
                    <div className="text-center">
                        <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
                            <i className="fas fa-hands-helping text-green-400"></i>
                        </div>
                        <h4 className="text-green-400 font-medium">Helper</h4>
                        <p className="text-xs text-gray-400">50+ points, 70%+ success rate</p>
                    </div>
                    <div className="text-center">
                        <div className="w-12 h-12 bg-gray-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
                            <i className="fas fa-seedling text-gray-400"></i>
                        </div>
                        <h4 className="text-gray-400 font-medium">Novice</h4>
                        <p className="text-xs text-gray-400">Starting your journey</p>
                    </div>
                </div>
            </div>
        </div>
    );
};