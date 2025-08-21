// Login Component - Demo authentication with any username/password
const Login = ({ onLogin }) => {
    // Form state management
    const [formData, setFormData] = useState({
        username: '',
        password: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    // Handle input changes
    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Basic validation
        if (!formData.username.trim() || !formData.password.trim()) {
            alert('Please enter both username and password');
            return;
        }

        setIsLoading(true);
        
        // Simulate login process with demo user data
        setTimeout(() => {
            setIsLoading(false);
            
            // Create user data based on username
            const userData = {
                ...sampleData.user,
                name: formData.username,
                email: `${formData.username.toLowerCase().replace(/\s+/g, '.')}@example.com`,
                avatar: formData.username.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
            };
            
            onLogin(userData);
        }, 1500);
    };

    // Demo login with predefined user
    const handleDemoLogin = () => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            onLogin(sampleData.user);
        }, 1000);
    };

    return (
        <div className="min-h-screen dark-gradient-bg flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                {/* Login Card */}
                <div className="glass-card rounded-2xl p-8 pulse-glow float">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <i className="fas fa-graduation-cap text-4xl neon-blue mb-4 pulse-glow"></i>
                        <h1 className="text-3xl font-bold text-white text-glow">Welcome Back</h1>
                        <p className="text-gray-300 mt-2">Sign in to continue your learning journey</p>
                    </div>

                    {/* Demo Notice */}
                    <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mb-6">
                        <div className="flex items-center">
                            <i className="fas fa-info-circle text-blue-400 mr-2"></i>
                            <div>
                                <p className="text-sm text-blue-400 font-medium">Demo Mode</p>
                                <p className="text-xs text-gray-400">Use any username and password to login</p>
                            </div>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Username Field */}
                        <div className="relative">
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Username
                            </label>
                            <input
                                type="text"
                                name="username"
                                value={formData.username}
                                onChange={handleInputChange}
                                placeholder="Enter your username"
                                className="w-full px-4 py-3 pr-12 glass-card rounded-lg text-white placeholder-gray-400 focus:outline-none search-glow transition-all duration-300"
                                required
                            />
                            <div className="absolute right-4 top-10 neon-blue">
                                <i className="fas fa-user"></i>
                            </div>
                        </div>

                        {/* Password Field */}
                        <div className="relative">
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Password
                            </label>
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={formData.password}
                                onChange={handleInputChange}
                                placeholder="Enter your password"
                                className="w-full px-4 py-3 pr-12 glass-card rounded-lg text-white placeholder-gray-400 focus:outline-none search-glow transition-all duration-300"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-10 neon-blue hover:text-cyan-300 transition-colors duration-200"
                            >
                                <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                            </button>
                        </div>

                        {/* Remember Me & Forgot Password */}
                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center text-gray-300 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                    className="mr-2 w-4 h-4 text-cyan-400 bg-transparent border border-cyan-500 rounded focus:ring-cyan-400 focus:ring-2"
                                />
                                Remember me
                            </label>
                            <button
                                type="button"
                                className="neon-blue hover:text-cyan-300 transition-colors duration-200"
                            >
                                Forgot password?
                            </button>
                        </div>

                        {/* Login Button */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-3 px-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover-scale pulse-glow transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <>
                                    <i className="fas fa-spinner fa-spin mr-2"></i>
                                    Signing in...
                                </>
                            ) : (
                                <>
                                    <i className="fas fa-sign-in-alt mr-2"></i>
                                    Sign In
                                </>
                            )}
                        </button>

                        {/* Demo Login Button */}
                        <button
                            type="button"
                            onClick={handleDemoLogin}
                            disabled={isLoading}
                            className="w-full py-3 px-4 btn-neon rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <i className="fas fa-play mr-2"></i>
                            Try Demo Account
                        </button>
                    </form>

                    {/* Register Link */}
                    <div className="mt-6 text-center">
                        <p className="text-gray-300">
                            Don't have an account?{' '}
                            <button className="neon-blue hover:text-cyan-300 font-medium transition-colors duration-200">
                                Create Account
                            </button>
                        </p>
                    </div>

                    {/* Features List */}
                    <div className="mt-8 pt-6 border-t border-gray-600">
                        <h3 className="text-sm font-medium text-gray-300 mb-3">What you can do:</h3>
                        <div className="space-y-2">
                            <div className="flex items-center text-xs text-gray-400">
                                <i className="fas fa-check text-green-400 mr-2"></i>
                                Ask and solve academic doubts
                            </div>
                            <div className="flex items-center text-xs text-gray-400">
                                <i className="fas fa-check text-green-400 mr-2"></i>
                                Earn points and climb leaderboards
                            </div>
                            <div className="flex items-center text-xs text-gray-400">
                                <i className="fas fa-check text-green-400 mr-2"></i>
                                Track your learning progress
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center mt-6">
                    <p className="text-xs text-gray-500">
                        By signing in, you agree to our Terms of Service and Privacy Policy
                    </p>
                </div>
            </div>
        </div>
    );
};