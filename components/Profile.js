// Profile Component - User profile management and history
const Profile = ({ onDoubtClick, currentUser }) => {
    // State management
    const [isEditing, setIsEditing] = useState(false);
    const [activeTab, setActiveTab] = useState('overview');
    const [profileData, setProfileData] = useState({
        name: currentUser.name,
        email: currentUser.email,
        bio: currentUser.bio || "Passionate about learning and helping fellow students solve complex problems. Always eager to learn and share knowledge."
    });

    // Handle profile data changes
    const handleInputChange = (e) => {
        setProfileData({
            ...profileData,
            [e.target.name]: e.target.value
        });
    };

    // Save profile changes
    const handleSave = () => {
        setIsEditing(false);
        // In a real app, this would make an API call
        alert('Profile updated successfully! 🎉');
    };

    // Tab configuration
    const tabs = [
        { id: 'overview', name: 'Overview', icon: 'fas fa-chart-line' },
        { id: 'doubts', name: 'My Doubts', icon: 'fas fa-question-circle' },
        { id: 'solutions', name: 'My Solutions', icon: 'fas fa-lightbulb' },
        { id: 'achievements', name: 'Achievements', icon: 'fas fa-trophy' }
    ];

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

    // Doubt Card Component
    const DoubtCard = ({ doubt, delay, type = 'doubt' }) => (
        <div 
            className={`glass-card rounded-xl p-6 mb-4 hover-glow cursor-pointer transition-all duration-300 ${delay}`}
            onClick={() => onDoubtClick(doubt, type)}
        >
            <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-semibold text-white text-glow hover:text-cyan-400 transition-colors duration-300">
                    {doubt.title}
                </h3>
                <div className="flex items-center space-x-2">
                    {doubt.status === 'resolved' && (
                        <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full border border-green-500/30">
                            <i className="fas fa-check mr-1"></i>
                            Resolved
                        </span>
                    )}
                    {type === 'solution' && (
                        <span className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full border border-blue-500/30">
                            +{doubt.pointsEarned} pts
                        </span>
                    )}
                </div>
            </div>
            
            <p className="text-gray-300 text-sm mb-3 line-clamp-2">
                {type === 'solution' ? doubt.myAnswer : doubt.description}
            </p>
            
            <div className="flex justify-between items-center text-sm text-gray-400">
                <div className="flex items-center space-x-4">
                    <span><i className="fas fa-clock mr-1 neon-green"></i>{doubt.timeAgo}</span>
                    <span><i className="fas fa-eye mr-1 neon-yellow"></i>{doubt.views || 0} views</span>
                </div>
                
                <div className="flex items-center space-x-4">
                    <span className="flex items-center">
                        <i className="fas fa-thumbs-up mr-1 neon-blue"></i>
                        {doubt.upvotes}
                    </span>
                    {type === 'doubt' && (
                        <span className="flex items-center">
                            <i className="fas fa-comment mr-1 neon-purple"></i>
                            {doubt.answers}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );

    // Achievement Card Component
    const AchievementCard = ({ achievement, delay }) => (
        <div className={`glass-card rounded-xl p-6 hover-glow ${delay} ${achievement.earned ? 'border-l-4 border-yellow-500' : 'opacity-60'}`}>
            <div className="flex items-center mb-4">
                <div className={`p-4 rounded-full ${achievement.earned ? 'bg-gradient-to-r from-yellow-500 to-orange-500' : 'bg-gray-600'} mr-4 ${achievement.earned ? 'pulse-glow' : ''}`}>
                    <i className={`${achievement.icon} text-2xl text-white`}></i>
                </div>
                <div>
                    <h3 className={`text-lg font-semibold ${achievement.earned ? 'text-white text-glow' : 'text-gray-400'}`}>
                        {achievement.name}
                    </h3>
                    <p className="text-sm text-gray-400">{achievement.description}</p>
                </div>
            </div>
            {achievement.earned && (
                <div className="text-xs text-yellow-400">
                    <i className="fas fa-check-circle mr-1"></i>
                    Unlocked
                </div>
            )}
        </div>
    );

    // Render tab content
    const renderTabContent = () => {
        switch (activeTab) {
            case 'overview':
                return (
                    <div className="space-y-6">
                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <StatCard
                                icon="fas fa-question-circle"
                                title="Doubts Asked"
                                value={currentUser.stats.doubtsAsked}
                                subtitle="This month"
                                color="from-blue-500 to-cyan-500"
                                delay="delay-100"
                            />
                            <StatCard
                                icon="fas fa-check-circle"
                                title="Doubts Solved"
                                value={currentUser.stats.doubtsSolved}
                                subtitle={`${currentUser.stats.successRate}% success rate`}
                                color="from-green-500 to-emerald-500"
                                delay="delay-200"
                            />
                            <StatCard
                                icon="fas fa-trophy"
                                title="Points Earned"
                                value={currentUser.stats.pointsEarned}
                                subtitle={`${currentUser.stats.streak} day streak`}
                                color="from-yellow-500 to-orange-500"
                                delay="delay-300"
                            />
                            <StatCard
                                icon="fas fa-medal"
                                title="Current Rank"
                                value={`#${currentUser.stats.currentRank}`}
                                subtitle="Global ranking"
                                color="from-purple-500 to-pink-500"
                                delay="delay-400"
                            />
                        </div>

                        {/* Recent Activity */}
                        <div className="glass-card rounded-xl p-6">
                            <h3 className="text-xl font-bold text-white text-glow mb-4">
                                <i className="fas fa-clock neon-blue mr-2"></i>
                                Recent Activity
                            </h3>
                            <div className="space-y-4">
                                {sampleData.recentActivity.map((activity, index) => (
                                    <div key={activity.id} className={`flex items-center p-3 glass-card rounded-lg delay-${(index + 1) * 100}`}>
                                        <div className="p-2 rounded-full bg-blue-500/20 text-blue-400 mr-4">
                                            <i className={activity.icon}></i>
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-white text-sm">{activity.message}</p>
                                            <p className="text-gray-400 text-xs">{activity.time}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                );

            case 'doubts':
                return (
                    <div>
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-white text-glow">My Doubts</h3>
                            <span className="text-sm text-gray-400">{sampleData.myDoubts.length} doubts</span>
                        </div>
                        {sampleData.myDoubts.map((doubt, index) => (
                            <DoubtCard key={doubt.id} doubt={doubt} delay={`delay-${(index + 1) * 100}`} type="doubt" />
                        ))}
                    </div>
                );

            case 'solutions':
                return (
                    <div>
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-white text-glow">My Solutions</h3>
                            <span className="text-sm text-gray-400">{sampleData.mySolutions.length} solutions</span>
                        </div>
                        {sampleData.mySolutions.map((solution, index) => (
                            <DoubtCard key={solution.id} doubt={solution} delay={`delay-${(index + 1) * 100}`} type="solution" />
                        ))}
                    </div>
                );

            case 'achievements':
                return (
                    <div>
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-white text-glow">Achievements</h3>
                            <span className="text-sm text-gray-400">
                                {currentUser.achievements.filter(a => a.earned).length} of {currentUser.achievements.length} unlocked
                            </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {currentUser.achievements.map((achievement, index) => (
                                <AchievementCard key={achievement.id} achievement={achievement} delay={`delay-${(index + 1) * 100}`} />
                            ))}
                        </div>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Profile Header */}
            <div className="glass-card rounded-xl p-8 mb-8 fade-in">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center">
                        <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-3xl font-bold text-white mr-6 pulse-glow">
                            {currentUser.avatar}
                        </div>
                        <div>
                            {isEditing ? (
                                <input
                                    type="text"
                                    name="name"
                                    value={profileData.name}
                                    onChange={handleInputChange}
                                    className="text-3xl font-bold bg-transparent border-b-2 border-cyan-400 text-white placeholder-gray-400 focus:outline-none mb-2"
                                />
                            ) : (
                                <h1 className="text-3xl font-bold text-white text-glow">{profileData.name}</h1>
                            )}
                            {isEditing ? (
                                <input
                                    type="email"
                                    name="email"
                                    value={profileData.email}
                                    onChange={handleInputChange}
                                    className="text-gray-300 bg-transparent border-b border-gray-500 focus:outline-none"
                                />
                            ) : (
                                <p className="text-gray-300">{profileData.email}</p>
                            )}
                            <p className="text-sm text-gray-400 mt-1">Member since {currentUser.joinDate}</p>
                        </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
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
                            <button
                                onClick={() => setIsEditing(true)}
                                className="px-4 py-2 btn-neon rounded-lg transition-all duration-300"
                            >
                                <i className="fas fa-edit mr-2"></i>
                                Edit Profile
                            </button>
                        )}
                    </div>
                </div>
                
                {/* Bio Section */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-2">About</h3>
                    {isEditing ? (
                        <textarea
                            name="bio"
                            value={profileData.bio}
                            onChange={handleInputChange}
                            rows="3"
                            className="w-full px-4 py-3 glass-card rounded-lg text-white placeholder-gray-400 focus:outline-none search-glow transition-all duration-300"
                        />
                    ) : (
                        <p className="text-gray-300">{profileData.bio}</p>
                    )}
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="mb-8 slide-in-left">
                <div className="flex flex-wrap gap-2">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-6 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                                activeTab === tab.id
                                    ? 'bg-gradient-to-r from-blue-500/30 to-cyan-500/30 text-cyan-400 border border-cyan-500/50 pulse-glow'
                                    : 'glass-card text-gray-300 hover:text-cyan-400 hover:border-cyan-500/30'
                            }`}
                        >
                            <i className={`${tab.icon} mr-2`}></i>
                            {tab.name}
                        </button>
                    ))}
                </div>
            </div>

            {/* Tab Content */}
            <div className="slide-up">
                {renderTabContent()}
            </div>
        </div>
    );
};