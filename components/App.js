// Main App Component - Handles routing and global state management
const App = () => {
    // State management for current page and authentication
    const [currentPage, setCurrentPage] = useState('dashboard');
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [selectedDoubt, setSelectedDoubt] = useState(null);
    const [selectedMyItem, setSelectedMyItem] = useState(null);
    const [myItemType, setMyItemType] = useState(null);
    const [currentUser, setCurrentUser] = useState(sampleData.user);

    // Authentication handlers
    const handleLogin = (userData = null) => {
        setIsLoggedIn(true);
        setCurrentPage('dashboard');
        if (userData) {
            setCurrentUser(userData);
        }
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
        setCurrentPage('dashboard');
        setSelectedDoubt(null);
        setSelectedMyItem(null);
        setMyItemType(null);
    };

    // Navigation handlers
    const handleDoubtClick = (doubt) => {
        setSelectedDoubt(doubt);
        setCurrentPage('doubt-detail');
    };

    const handleMyDoubtClick = (item, type) => {
        setSelectedMyItem(item);
        setMyItemType(type);
        setCurrentPage('my-doubt-detail');
    };

    const handleBackToDashboard = () => {
        setSelectedDoubt(null);
        setCurrentPage('dashboard');
    };

    const handleBackToProfile = () => {
        setSelectedMyItem(null);
        setMyItemType(null);
        setCurrentPage('profile');
    };

    // Page rendering logic
    const renderPage = () => {
        switch (currentPage) {
            case 'dashboard':
                return <Dashboard onDoubtClick={handleDoubtClick} currentUser={currentUser} />;
            case 'doubt-detail':
                return <DoubtDetail doubt={selectedDoubt} onBack={handleBackToDashboard} currentUser={currentUser} />;
            case 'ask-doubt':
                return <AskDoubt currentUser={currentUser} onSuccess={() => setCurrentPage('dashboard')} />;
            case 'solve-doubt':
                return <SolveDoubt onDoubtClick={handleDoubtClick} currentUser={currentUser} />;
            case 'leaderboard':
                return <Leaderboard currentUser={currentUser} />;
            case 'profile':
                return <Profile onDoubtClick={handleMyDoubtClick} currentUser={currentUser} />;
            case 'my-doubt-detail':
                return <MyDoubtDetail item={selectedMyItem} type={myItemType} onBack={handleBackToProfile} currentUser={currentUser} />;
            case 'settings':
                return <Settings currentUser={currentUser} onUserUpdate={setCurrentUser} />;
            default:
                return <Dashboard onDoubtClick={handleDoubtClick} currentUser={currentUser} />;
        }
    };

    // Show login page if not authenticated
    if (!isLoggedIn) {
        return <Login onLogin={handleLogin} />;
    }

    // Main app layout with navigation
    return (
        <div className="min-h-screen dark-gradient-bg flex flex-col">
            <Navigation 
                currentPage={currentPage} 
                setCurrentPage={setCurrentPage}
                onLogout={handleLogout}
                currentUser={currentUser}
            />
            <main className="flex-1 transition-all duration-300">
                {renderPage()}
            </main>
            <Footer />
            <Chat currentUser={currentUser} />
        </div>
    );
};