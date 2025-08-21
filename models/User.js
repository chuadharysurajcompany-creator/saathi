// User Model
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true,
        maxlength: [50, 'Name cannot exceed 50 characters']
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [6, 'Password must be at least 6 characters'],
        select: false // Don't include password in queries by default
    },
    avatar: {
        type: String,
        default: function() {
            return this.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
        }
    },
    bio: {
        type: String,
        maxlength: [500, 'Bio cannot exceed 500 characters']
    },
    phone: {
        type: String,
        match: [/^\+?[\d\s\-\(\)]+$/, 'Please enter a valid phone number']
    },
    location: {
        type: String,
        maxlength: [100, 'Location cannot exceed 100 characters']
    },
    website: {
        type: String,
        match: [/^https?:\/\/.+/, 'Please enter a valid URL']
    },
    role: {
        type: String,
        enum: ['student', 'teacher', 'admin'],
        default: 'student'
    },
    subjects: [{
        type: String,
        enum: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'English', 'History', 'Economics']
    }],
    stats: {
        doubtsAsked: { type: Number, default: 0 },
        doubtsSolved: { type: Number, default: 0 },
        pointsEarned: { type: Number, default: 0 },
        successRate: { type: Number, default: 0 },
        streak: { type: Number, default: 0 },
        currentRank: { type: Number, default: 0 }
    },
    achievements: [{
        id: String,
        name: String,
        description: String,
        icon: String,
        earned: { type: Boolean, default: false },
        earnedAt: Date
    }],
    preferences: {
        emailNotifications: { type: Boolean, default: true },
        pushNotifications: { type: Boolean, default: false },
        weeklyDigest: { type: Boolean, default: true },
        darkMode: { type: Boolean, default: true },
        language: { type: String, default: 'English' },
        timezone: { type: String, default: 'UTC-5' }
    },
    privacy: {
        profileVisibility: { type: String, enum: ['public', 'members', 'private'], default: 'public' },
        showEmail: { type: Boolean, default: false },
        showStats: { type: Boolean, default: true },
        allowMessages: { type: Boolean, default: true },
        showOnlineStatus: { type: Boolean, default: true }
    },
    isVerified: { type: Boolean, default: false },
    verificationToken: String,
    resetPasswordToken: String,
    resetPasswordExpire: Date,
    lastLogin: Date,
    isOnline: { type: Boolean, default: false },
    lastSeen: { type: Date, default: Date.now }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Virtual for user's badge based on points
userSchema.virtual('badge').get(function() {
    const points = this.stats.pointsEarned;
    const successRate = this.stats.successRate;
    
    if (points >= 500 && successRate >= 90) return 'Expert';
    if (points >= 200 && successRate >= 80) return 'Scholar';
    if (points >= 50 && successRate >= 70) return 'Helper';
    return 'Novice';
});

// Index for better query performance
userSchema.index({ email: 1 });
userSchema.index({ 'stats.pointsEarned': -1 });
userSchema.index({ role: 1 });
userSchema.index({ isOnline: 1 });

// Hash password before saving
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    
    try {
        const salt = await bcrypt.genSalt(12);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

// Update stats method
userSchema.methods.updateStats = function(type, points = 0) {
    switch (type) {
        case 'doubtAsked':
            this.stats.doubtsAsked += 1;
            break;
        case 'doubtSolved':
            this.stats.doubtsSolved += 1;
            this.stats.pointsEarned += points;
            this.stats.successRate = Math.round((this.stats.doubtsSolved / (this.stats.doubtsSolved + 1)) * 100);
            break;
        case 'streak':
            this.stats.streak += 1;
            break;
        case 'resetStreak':
            this.stats.streak = 0;
            break;
    }
    return this.save();
};

// Add achievement method
userSchema.methods.addAchievement = function(achievementData) {
    const existingAchievement = this.achievements.find(a => a.id === achievementData.id);
    if (!existingAchievement) {
        this.achievements.push({
            ...achievementData,
            earned: true,
            earnedAt: new Date()
        });
        return this.save();
    }
    return Promise.resolve(this);
};

// Update online status
userSchema.methods.updateOnlineStatus = function(isOnline) {
    this.isOnline = isOnline;
    this.lastSeen = new Date();
    return this.save();
};

module.exports = mongoose.model('User', userSchema);