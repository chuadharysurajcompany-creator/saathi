// Sample data for the Doubt Solver application
// This file contains mock data for subjects, doubts, users, leaderboard, and notifications

const sampleData = {
    // Current logged-in user data
    user: {
        id: 1,
        name: "Alex Johnson",
        email: "alex.johnson@example.com",
        avatar: "AJ",
        bio: "Passionate about mathematics and helping fellow students solve complex problems. Always eager to learn and share knowledge.",
        joinDate: "2023-09-15",
        stats: {
            doubtsAsked: 24,
            doubtsSolved: 18,
            pointsEarned: 156,
            currentRank: 12,
            successRate: 89,
            streak: 7
        },
        achievements: [
            { id: 1, name: "First Doubt", description: "Asked your first doubt", icon: "fas fa-question-circle", earned: true },
            { id: 2, name: "Helper", description: "Solved 10 doubts", icon: "fas fa-hands-helping", earned: true },
            { id: 3, name: "Scholar", description: "Earned 100 points", icon: "fas fa-graduation-cap", earned: true },
            { id: 4, name: "Expert", description: "Solved 50 doubts", icon: "fas fa-star", earned: false }
        ]
    },
    
    // Sample doubts data
    doubts: [
        {
            id: 1,
            title: "How to solve quadratic equations using the quadratic formula?",
            description: "I'm having trouble understanding when and how to use the quadratic formula. Can someone explain the steps with an example? I know the formula is x = (-b ± √(b²-4ac))/2a but I get confused with the discriminant part.",
            subject: "Mathematics",
            tags: ["algebra", "quadratic", "formula", "discriminant"],
            author: "Sarah Johnson",
            authorAvatar: "SJ",
            timeAgo: "2 hours ago",
            views: 24,
            upvotes: 12,
            answers: 5,
            difficulty: "Medium",
            isResolved: false
        },
        {
            id: 2,
            title: "Explain the concept of photosynthesis in plants",
            description: "I need help understanding the process of photosynthesis, especially the light and dark reactions. What are the inputs and outputs? How do chloroplasts work in this process?",
            subject: "Biology",
            tags: ["photosynthesis", "plants", "biology", "chloroplasts"],
            author: "Mike Chen",
            authorAvatar: "MC",
            timeAgo: "4 hours ago",
            views: 18,
            upvotes: 8,
            answers: 3,
            difficulty: "Easy",
            isResolved: true
        },
        {
            id: 3,
            title: "Understanding Newton's laws of motion",
            description: "Can someone help me understand the three laws of motion with real-world examples? I'm particularly confused about the third law and how forces work in pairs.",
            subject: "Physics",
            tags: ["newton", "motion", "physics", "forces"],
            author: "Emily Wilson",
            authorAvatar: "EW",
            timeAgo: "6 hours ago",
            views: 32,
            upvotes: 15,
            answers: 7,
            difficulty: "Medium",
            isResolved: false
        },
        {
            id: 4,
            title: "Binary search algorithm implementation",
            description: "I'm struggling with implementing binary search in Python. Can someone show me the correct approach with both recursive and iterative methods?",
            subject: "Computer Science",
            tags: ["algorithm", "python", "search", "recursion"],
            author: "David Lee",
            authorAvatar: "DL",
            timeAgo: "1 day ago",
            views: 45,
            upvotes: 20,
            answers: 9,
            difficulty: "Hard",
            isResolved: true
        },
        {
            id: 5,
            title: "Organic chemistry reaction mechanisms",
            description: "Need help understanding SN1 and SN2 reaction mechanisms in organic chemistry. What are the key differences and when does each occur?",
            subject: "Chemistry",
            tags: ["organic", "reactions", "mechanisms", "SN1", "SN2"],
            author: "Lisa Park",
            authorAvatar: "LP",
            timeAgo: "1 day ago",
            views: 28,
            upvotes: 11,
            answers: 4,
            difficulty: "Hard",
            isResolved: false
        },
        {
            id: 6,
            title: "Calculus integration by parts",
            description: "How do I choose u and dv when using integration by parts? I always get confused about which function to differentiate and which to integrate.",
            subject: "Mathematics",
            tags: ["calculus", "integration", "by-parts"],
            author: "Tom Wilson",
            authorAvatar: "TW",
            timeAgo: "2 days ago",
            views: 19,
            upvotes: 7,
            answers: 6,
            difficulty: "Medium",
            isResolved: true
        }
    ],
    
    // Leaderboard data
    leaderboard: [
        {
            id: 1,
            rank: 1,
            name: "Alex Smith",
            points: 2450,
            doubtsSolved: 142,
            successRate: 89,
            avatar: "AS",
            badge: "Expert"
        },
        {
            id: 2,
            rank: 2,
            name: "Priya Sharma",
            points: 2280,
            doubtsSolved: 128,
            successRate: 92,
            avatar: "PS",
            badge: "Scholar"
        },
        {
            id: 3,
            rank: 3,
            name: "Michael Johnson",
            points: 2100,
            doubtsSolved: 115,
            successRate: 87,
            avatar: "MJ",
            badge: "Helper"
        },
        {
            id: 4,
            rank: 4,
            name: "Emily Wilson",
            points: 1890,
            doubtsSolved: 98,
            successRate: 91,
            avatar: "EW",
            badge: "Scholar"
        },
        {
            id: 5,
            rank: 5,
            name: "David Lee",
            points: 1650,
            doubtsSolved: 87,
            successRate: 85,
            avatar: "DL",
            badge: "Helper"
        },
        {
            id: 6,
            rank: 6,
            name: "Sarah Johnson",
            points: 1420,
            doubtsSolved: 76,
            successRate: 88,
            avatar: "SJ",
            badge: "Helper"
        },
        {
            id: 7,
            rank: 7,
            name: "Mike Chen",
            points: 1280,
            doubtsSolved: 69,
            successRate: 83,
            avatar: "MC",
            badge: "Novice"
        },
        {
            id: 8,
            rank: 8,
            name: "Lisa Park",
            points: 1150,
            doubtsSolved: 62,
            successRate: 86,
            avatar: "LP",
            badge: "Novice"
        }
    ],
    
    // Available subjects
    subjects: [
        {
            id: 1,
            name: "Mathematics",
            icon: "fas fa-calculator",
            color: "neon-blue",
            description: "Algebra, Calculus, Geometry, Statistics",
            doubtCount: 45
        },
        {
            id: 2,
            name: "Physics",
            icon: "fas fa-atom",
            color: "neon-green",
            description: "Mechanics, Thermodynamics, Electromagnetism",
            doubtCount: 32
        },
        {
            id: 3,
            name: "Chemistry",
            icon: "fas fa-flask",
            color: "neon-yellow",
            description: "Organic, Inorganic, Physical Chemistry",
            doubtCount: 28
        },
        {
            id: 4,
            name: "Biology",
            icon: "fas fa-dna",
            color: "neon-purple",
            description: "Cell Biology, Genetics, Ecology",
            doubtCount: 23
        },
        {
            id: 5,
            name: "Computer Science",
            icon: "fas fa-code",
            color: "neon-blue",
            description: "Programming, Algorithms, Data Structures",
            doubtCount: 67
        },
        {
            id: 6,
            name: "English",
            icon: "fas fa-book",
            color: "neon-green",
            description: "Grammar, Literature, Writing",
            doubtCount: 19
        },
        {
            id: 7,
            name: "History",
            icon: "fas fa-landmark",
            color: "neon-yellow",
            description: "World History, Ancient Civilizations",
            doubtCount: 15
        },
        {
            id: 8,
            name: "Economics",
            icon: "fas fa-chart-line",
            color: "neon-purple",
            description: "Microeconomics, Macroeconomics",
            doubtCount: 12
        }
    ],
    
    // Notifications
    notifications: [
        {
            id: 1,
            type: "answer",
            title: "New answer on your doubt",
            message: "Someone answered your question about 'Integration by parts formula'",
            time: "2 minutes ago",
            read: false,
            icon: "fas fa-comment",
            doubtId: 6
        },
        {
            id: 2,
            type: "upvote",
            title: "Your answer was upvoted",
            message: "Your answer on 'Trigonometric identities' received an upvote",
            time: "1 hour ago",
            read: false,
            icon: "fas fa-thumbs-up"
        },
        {
            id: 3,
            type: "points",
            title: "Points earned",
            message: "You earned 15 points for solving a doubt",
            time: "3 hours ago",
            read: true,
            icon: "fas fa-trophy"
        },
        {
            id: 4,
            type: "follow",
            title: "New follower",
            message: "Alex Smith started following you",
            time: "1 day ago",
            read: true,
            icon: "fas fa-user-plus"
        },
        {
            id: 5,
            type: "badge",
            title: "Achievement unlocked",
            message: "You earned the 'Helper' badge for solving 10 doubts",
            time: "2 days ago",
            read: true,
            icon: "fas fa-medal"
        }
    ],
    
    // User's personal doubts
    myDoubts: [
        {
            id: 101,
            title: "Integration by parts formula",
            description: "How do I solve integration by parts problems step by step? I understand the formula but struggle with applying it to complex functions.",
            subject: "Mathematics",
            tags: ["calculus", "integration", "formula"],
            author: "Alex Johnson",
            timeAgo: "2 days ago",
            views: 15,
            upvotes: 3,
            answers: 3,
            isMyDoubt: true,
            status: "open"
        },
        {
            id: 102,
            title: "React hooks best practices",
            description: "What are the best practices when using React hooks? When should I use useEffect vs useLayoutEffect?",
            subject: "Computer Science",
            tags: ["react", "hooks", "javascript"],
            author: "Alex Johnson",
            timeAgo: "5 days ago",
            views: 8,
            upvotes: 2,
            answers: 2,
            isMyDoubt: true,
            status: "resolved"
        }
    ],
    
    // User's solutions
    mySolutions: [
        {
            id: 201,
            doubtId: 1,
            title: "Quadratic equations solution",
            originalQuestion: "How to solve quadratic equations using the quadratic formula?",
            myAnswer: "The quadratic formula x = (-b ± √(b²-4ac))/2a is used when you have an equation in the form ax² + bx + c = 0. Here's a step-by-step approach...",
            subject: "Mathematics",
            timeAgo: "1 day ago",
            pointsEarned: 15,
            upvotes: 5,
            isMySolution: true
        },
        {
            id: 202,
            doubtId: 3,
            title: "Newton's laws explanation",
            originalQuestion: "Understanding Newton's laws of motion",
            myAnswer: "Newton's three laws of motion are fundamental principles in physics. First Law (Inertia): An object at rest stays at rest...",
            subject: "Physics",
            timeAgo: "3 days ago",
            pointsEarned: 12,
            upvotes: 3,
            isMySolution: true
        }
    ],
    
    // Recent activity
    recentActivity: [
        {
            id: 1,
            type: "doubt_asked",
            message: "You asked a doubt about Integration by parts",
            time: "2 days ago",
            icon: "fas fa-question-circle"
        },
        {
            id: 2,
            type: "doubt_solved",
            message: "You solved a doubt about Quadratic equations",
            time: "1 day ago",
            icon: "fas fa-check-circle"
        },
        {
            id: 3,
            type: "points_earned",
            message: "You earned 15 points",
            time: "1 day ago",
            icon: "fas fa-trophy"
        }
    ]
};