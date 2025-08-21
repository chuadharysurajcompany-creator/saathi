// Settings Component - Manage user preferences and account settings
const Settings = ({ currentUser, onUserUpdate }) => {
    // State management
    const [activeTab, setActiveTab] = useState('account');
    const [accountData, setAccountData] = useState({
        name: currentUser.name,
        email: currentUser.email,
        bio: currentUser.bio || '',
        phone: '+1 (555) 123-4567',
        location: 'New York, USA',
        website: 'https://example.com'
    });
    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });
    const [preferences, setPreferences] = useState({
        emailNotifications: true,
        pushNotifications: false,
        weeklyDigest: true,
        darkMode: true,
        language: 'English',
        timezone: 'UTC-5',
        autoSave: true,
        soundEffects: false
    });
    const [privacySettings, setPrivacySettings] = useState({
        profileVisibility: 'public',
        showEmail: false,
        showStats: true,
        allowMessages: true,
        showOnlineStatus: true
    });

    // Tab configuration
    const tabs = [
        { id: 'account', name: 'Account', icon: 'fas fa-user' },
        { id: 'preferences', name: 'Preferences', icon: 'fas fa-cog' },
        { id: 'privacy', name: 'Privacy', icon: 'fas fa-shield-alt' },
        { id: 'notifications', name: 'Notifications', icon: 'fas fa-bell' }
    ];

    // Handle input changes
    const handleAccountChange = (e) => {
        setAccountData({
            ...accountData,
            [e.target.name]: e.target.value
        });
    };

    const handlePasswordChange = (e) => {
        setPasswordData({
            ...passwordData,
            [e.target.name]: e.target.value
        });
    };

    const handlePreferenceChange = (key, value) => {
        setPreferences({
            ...preferences,
            [key]: value
        });
    };

    const handlePrivacyChange = (key, value) => {
        setPrivacySettings({
            ...privacySettings,
            [key]: value
        });
    };

    // Save functions
    const saveAccountSettings = () => {
        // In a real app, this would make an API call
        onUserUpdate({ ...currentUser, ...accountData });
        alert('Account settings saved successfully! 🎉');
    };

    const savePasswordSettings = () => {
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            alert('New passwords do not match!');
            return;
        }
        if (passwordData.newPassword.length < 6) {
            alert('Password must be at least 6 characters long!');
            return;
        }
        // In a real app, this would make an API call
        setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        alert('Password updated successfully! 🎉');
    };

    const savePreferences = () => {
        // In a real app, this would make an API call
        alert('Preferences saved successfully! 🎉');
    };

    const savePrivacySettings = () => {
        // In a real app, this would make an API call
        alert('Privacy settings saved successfully! 🎉');
    };

    // Toggle Component
    const Toggle = ({ checked, onChange, label, description }) => (
        <div className="flex items-center justify-between py-3">
            <div>
                <p className="text-white font-medium">{label}</p>
                {description && <p className="text-sm text-gray-400">{description}</p>}
            </div>
            <button
                onClick={() => onChange(!checked)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 ${
                    checked ? 'bg-gradient-to-r from-blue-500 to-cyan-500' : 'bg-gray-600'
                }`}
            >
                <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${
                        checked ? 'translate-x-6' : 'translate-x-1'
                    }`}
                />
            </button>
        </div>
    );

    // Render tab content
    const renderTabContent = () => {
        switch (activeTab) {
            case 'account':
                return (
                    <div className="space-y-6">
                        {/* Profile Information */}
                        <div className="glass-card rounded-xl p-6">
                            <h3 className="text-xl font-bold text-white text-glow mb-4">
                                <i className="fas fa-user neon-blue mr-2"></i>
                                Profile Information
                            </h3>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={accountData.name}
                                        onChange={handleAccountChange}
                                        className="w-full px-4 py-3 glass-card rounded-lg text-white placeholder-gray-400 focus:outline-none search-glow transition-all duration-300"
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={accountData.email}
                                        onChange={handleAccountChange}
                                        className="w-full px-4 py-3 glass-card rounded-lg text-white placeholder-gray-400 focus:outline-none search-glow transition-all duration-300"
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={accountData.phone}
                                        onChange={handleAccountChange}
                                        className="w-full px-4 py-3 glass-card rounded-lg text-white placeholder-gray-400 focus:outline-none search-glow transition-all duration-300"
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Location</label>
                                    <input
                                        type="text"
                                        name="location"
                                        value={accountData.location}
                                        onChange={handleAccountChange}
                                        className="w-full px-4 py-3 glass-card rounded-lg text-white placeholder-gray-400 focus:outline-none search-glow transition-all duration-300"
                                    />
                                </div>
                            </div>
                            
                            <div className="mt-6">
                                <label className="block text-sm font-medium text-gray-300 mb-2">Bio</label>
                                <textarea
                                    name="bio"
                                    value={accountData.bio}
                                    onChange={handleAccountChange}
                                    rows="4"
                                    className="w-full px-4 py-3 glass-card rounded-lg text-white placeholder-gray-400 focus:outline-none search-glow transition-all duration-300"
                                    placeholder="Tell us about yourself..."
                                />
                            </div>
                            
                            <div className="mt-6">
                                <label className="block text-sm font-medium text-gray-300 mb-2">Website</label>
                                <input
                                    type="url"
                                    name="website"
                                    value={accountData.website}
                                    onChange={handleAccountChange}
                                    className="w-full px-4 py-3 glass-card rounded-lg text-white placeholder-gray-400 focus:outline-none search-glow transition-all duration-300"
                                    placeholder="https://example.com"
                                />
                            </div>
                            
                            <div className="mt-6 flex justify-end">
                                <button
                                    onClick={saveAccountSettings}
                                    className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover-scale pulse-glow transition-all duration-300"
                                >
                                    <i className="fas fa-save mr-2"></i>
                                    Save Changes
                                </button>
                            </div>
                        </div>

                        {/* Change Password */}
                        <div className="glass-card rounded-xl p-6">
                            <h3 className="text-xl font-bold text-white text-glow mb-4">
                                <i className="fas fa-lock neon-yellow mr-2"></i>
                                Change Password
                            </h3>
                            
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Current Password</label>
                                    <input
                                        type="password"
                                        name="currentPassword"
                                        value={passwordData.currentPassword}
                                        onChange={handlePasswordChange}
                                        className="w-full px-4 py-3 glass-card rounded-lg text-white placeholder-gray-400 focus:outline-none search-glow transition-all duration-300"
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">New Password</label>
                                    <input
                                        type="password"
                                        name="newPassword"
                                        value={passwordData.newPassword}
                                        onChange={handlePasswordChange}
                                        className="w-full px-4 py-3 glass-card rounded-lg text-white placeholder-gray-400 focus:outline-none search-glow transition-all duration-300"
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Confirm New Password</label>
                                    <input
                                        type="password"
                                        name="confirmPassword"
                                        value={passwordData.confirmPassword}
                                        onChange={handlePasswordChange}
                                        className="w-full px-4 py-3 glass-card rounded-lg text-white placeholder-gray-400 focus:outline-none search-glow transition-all duration-300"
                                    />
                                </div>
                            </div>
                            
                            <div className="mt-6 flex justify-end">
                                <button
                                    onClick={savePasswordSettings}
                                    className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover-scale pulse-glow transition-all duration-300"
                                >
                                    <i className="fas fa-key mr-2"></i>
                                    Update Password
                                </button>
                            </div>
                        </div>
                    </div>
                );

            case 'preferences':
                return (
                    <div className="glass-card rounded-xl p-6">
                        <h3 className="text-xl font-bold text-white text-glow mb-6">
                            <i className="fas fa-cog neon-green mr-2"></i>
                            Application Preferences
                        </h3>
                        
                        <div className="space-y-6">
                            {/* General Preferences */}
                            <div>
                                <h4 className="text-lg font-semibold text-white mb-4">General</h4>
                                <div className="space-y-4">
                                    <Toggle
                                        checked={preferences.darkMode}
                                        onChange={(value) => handlePreferenceChange('darkMode', value)}
                                        label="Dark Mode"
                                        description="Use dark theme throughout the application"
                                    />
                                    
                                    <Toggle
                                        checked={preferences.autoSave}
                                        onChange={(value) => handlePreferenceChange('autoSave', value)}
                                        label="Auto Save"
                                        description="Automatically save your work as you type"
                                    />
                                    
                                    <Toggle
                                        checked={preferences.soundEffects}
                                        onChange={(value) => handlePreferenceChange('soundEffects', value)}
                                        label="Sound Effects"
                                        description="Play sounds for notifications and interactions"
                                    />
                                </div>
                            </div>
                            
                            {/* Language & Region */}
                            <div>
                                <h4 className="text-lg font-semibold text-white mb-4">Language & Region</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Language</label>
                                        <select
                                            value={preferences.language}
                                            onChange={(e) => handlePreferenceChange('language', e.target.value)}
                                            className="w-full px-4 py-3 glass-card rounded-lg text-white bg-transparent focus:outline-none search-glow transition-all duration-300"
                                        >
                                            <option value="English" className="bg-gray-800">English</option>
                                            <option value="Spanish" className="bg-gray-800">Spanish</option>
                                            <option value="French" className="bg-gray-800">French</option>
                                            <option value="German" className="bg-gray-800">German</option>
                                        </select>
                                    </div>
                                    
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Timezone</label>
                                        <select
                                            value={preferences.timezone}
                                            onChange={(e) => handlePreferenceChange('timezone', e.target.value)}
                                            className="w-full px-4 py-3 glass-card rounded-lg text-white bg-transparent focus:outline-none search-glow transition-all duration-300"
                                        >
                                            <option value="UTC-5" className="bg-gray-800">UTC-5 (Eastern)</option>
                                            <option value="UTC-6" className="bg-gray-800">UTC-6 (Central)</option>
                                            <option value="UTC-7" className="bg-gray-800">UTC-7 (Mountain)</option>
                                            <option value="UTC-8" className="bg-gray-800">UTC-8 (Pacific)</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="mt-8 flex justify-end">
                            <button
                                onClick={savePreferences}
                                className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover-scale pulse-glow transition-all duration-300"
                            >
                                <i className="fas fa-save mr-2"></i>
                                Save Preferences
                            </button>
                        </div>
                    </div>
                );

            case 'privacy':
                return (
                    <div className="glass-card rounded-xl p-6">
                        <h3 className="text-xl font-bold text-white text-glow mb-6">
                            <i className="fas fa-shield-alt neon-purple mr-2"></i>
                            Privacy Settings
                        </h3>
                        
                        <div className="space-y-6">
                            {/* Profile Visibility */}
                            <div>
                                <h4 className="text-lg font-semibold text-white mb-4">Profile Visibility</h4>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Who can see your profile?</label>
                                        <select
                                            value={privacySettings.profileVisibility}
                                            onChange={(e) => handlePrivacyChange('profileVisibility', e.target.value)}
                                            className="w-full px-4 py-3 glass-card rounded-lg text-white bg-transparent focus:outline-none search-glow transition-all duration-300"
                                        >
                                            <option value="public" className="bg-gray-800">Everyone</option>
                                            <option value="members" className="bg-gray-800">Members Only</option>
                                            <option value="private" className="bg-gray-800">Private</option>
                                        </select>
                                    </div>
                                    
                                    <Toggle
                                        checked={privacySettings.showEmail}
                                        onChange={(value) => handlePrivacyChange('showEmail', value)}
                                        label="Show Email Address"
                                        description="Display your email on your public profile"
                                    />
                                    
                                    <Toggle
                                        checked={privacySettings.showStats}
                                        onChange={(value) => handlePrivacyChange('showStats', value)}
                                        label="Show Statistics"
                                        description="Display your points and rankings publicly"
                                    />
                                    
                                    <Toggle
                                        checked={privacySettings.showOnlineStatus}
                                        onChange={(value) => handlePrivacyChange('showOnlineStatus', value)}
                                        label="Show Online Status"
                                        description="Let others see when you're online"
                                    />
                                </div>
                            </div>
                            
                            {/* Communication */}
                            <div>
                                <h4 className="text-lg font-semibold text-white mb-4">Communication</h4>
                                <div className="space-y-4">
                                    <Toggle
                                        checked={privacySettings.allowMessages}
                                        onChange={(value) => handlePrivacyChange('allowMessages', value)}
                                        label="Allow Direct Messages"
                                        description="Let other users send you private messages"
                                    />
                                </div>
                            </div>
                        </div>
                        
                        <div className="mt-8 flex justify-end">
                            <button
                                onClick={savePrivacySettings}
                                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover-scale pulse-glow transition-all duration-300"
                            >
                                <i className="fas fa-shield-alt mr-2"></i>
                                Save Privacy Settings
                            </button>
                        </div>
                    </div>
                );

            case 'notifications':
                return (
                    <div className="glass-card rounded-xl p-6">
                        <h3 className="text-xl font-bold text-white text-glow mb-6">
                            <i className="fas fa-bell neon-yellow mr-2"></i>
                            Notification Settings
                        </h3>
                        
                        <div className="space-y-6">
                            {/* Email Notifications */}
                            <div>
                                <h4 className="text-lg font-semibold text-white mb-4">Email Notifications</h4>
                                <div className="space-y-4">
                                    <Toggle
                                        checked={preferences.emailNotifications}
                                        onChange={(value) => handlePreferenceChange('emailNotifications', value)}
                                        label="Email Notifications"
                                        description="Receive notifications via email"
                                    />
                                    
                                    <Toggle
                                        checked={preferences.weeklyDigest}
                                        onChange={(value) => handlePreferenceChange('weeklyDigest', value)}
                                        label="Weekly Digest"
                                        description="Get a weekly summary of your activity"
                                    />
                                </div>
                            </div>
                            
                            {/* Push Notifications */}
                            <div>
                                <h4 className="text-lg font-semibold text-white mb-4">Push Notifications</h4>
                                <div className="space-y-4">
                                    <Toggle
                                        checked={preferences.pushNotifications}
                                        onChange={(value) => handlePreferenceChange('pushNotifications', value)}
                                        label="Push Notifications"
                                        description="Receive push notifications in your browser"
                                    />
                                </div>
                            </div>
                        </div>
                        
                        <div className="mt-8 flex justify-end">
                            <button
                                onClick={savePreferences}
                                className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-lg hover-scale pulse-glow transition-all duration-300"
                            >
                                <i className="fas fa-bell mr-2"></i>
                                Save Notification Settings
                            </button>
                        </div>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header */}
            <div className="mb-8 fade-in">
                <h1 className="text-4xl font-bold text-white text-glow mb-2">Settings</h1>
                <p className="text-gray-300 text-lg">Manage your account preferences and privacy settings</p>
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