// Doubt Model
const mongoose = require('mongoose');

const doubtSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true,
        maxlength: [200, 'Title cannot exceed 200 characters']
    },
    description: {
        type: String,
        required: [true, 'Description is required'],
        maxlength: [2000, 'Description cannot exceed 2000 characters']
    },
    subject: {
        type: String,
        required: [true, 'Subject is required'],
        enum: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'English', 'History', 'Economics']
    },
    tags: [{
        type: String,
        trim: true,
        lowercase: true
    }],
    difficulty: {
        type: String,
        enum: ['Easy', 'Medium', 'Hard'],
        default: 'Medium'
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    attachments: [{
        filename: String,
        originalName: String,
        mimetype: String,
        size: Number,
        url: String,
        cloudinaryId: String
    }],
    answers: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Answer'
    }],
    upvotes: [{
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        createdAt: {
            type: Date,
            default: Date.now
        }
    }],
    downvotes: [{
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        createdAt: {
            type: Date,
            default: Date.now
        }
    }],
    views: [{
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        viewedAt: {
            type: Date,
            default: Date.now
        },
        ipAddress: String
    }],
    bookmarks: [{
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        createdAt: {
            type: Date,
            default: Date.now
        }
    }],
    isResolved: {
        type: Boolean,
        default: false
    },
    acceptedAnswer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Answer'
    },
    priority: {
        type: String,
        enum: ['low', 'medium', 'high', 'urgent'],
        default: 'medium'
    },
    status: {
        type: String,
        enum: ['open', 'in_progress', 'resolved', 'closed'],
        default: 'open'
    },
    reportCount: {
        type: Number,
        default: 0
    },
    reports: [{
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        reason: {
            type: String,
            enum: ['spam', 'inappropriate', 'duplicate', 'off-topic', 'other']
        },
        description: String,
        createdAt: {
            type: Date,
            default: Date.now
        }
    }],
    moderationStatus: {
        type: String,
        enum: ['pending', 'approved', 'rejected', 'flagged'],
        default: 'approved'
    }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Virtual for upvote count
doubtSchema.virtual('upvoteCount').get(function() {
    return this.upvotes ? this.upvotes.length : 0;
});

// Virtual for downvote count
doubtSchema.virtual('downvoteCount').get(function() {
    return this.downvotes ? this.downvotes.length : 0;
});

// Virtual for view count
doubtSchema.virtual('viewCount').get(function() {
    return this.views ? this.views.length : 0;
});

// Virtual for answer count
doubtSchema.virtual('answerCount').get(function() {
    return this.answers ? this.answers.length : 0;
});

// Virtual for time ago
doubtSchema.virtual('timeAgo').get(function() {
    const now = new Date();
    const diff = now - this.createdAt;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    
    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    return 'Just now';
});

// Virtual for points value based on difficulty
doubtSchema.virtual('pointsValue').get(function() {
    switch (this.difficulty) {
        case 'Easy': return 5;
        case 'Medium': return 10;
        case 'Hard': return 15;
        default: return 10;
    }
});

// Indexes for better query performance
doubtSchema.index({ subject: 1 });
doubtSchema.index({ tags: 1 });
doubtSchema.index({ author: 1 });
doubtSchema.index({ createdAt: -1 });
doubtSchema.index({ isResolved: 1 });
doubtSchema.index({ status: 1 });
doubtSchema.index({ 'upvotes.user': 1 });
doubtSchema.index({ title: 'text', description: 'text', tags: 'text' });

// Pre-save middleware
doubtSchema.pre('save', function(next) {
    // Clean and process tags
    if (this.tags && this.tags.length > 0) {
        this.tags = this.tags
            .map(tag => tag.trim().toLowerCase())
            .filter(tag => tag.length > 0)
            .slice(0, 10); // Limit to 10 tags
    }
    next();
});

// Methods
doubtSchema.methods.addView = function(userId, ipAddress) {
    // Check if user already viewed (to prevent duplicate views)
    const existingView = this.views.find(view => 
        view.user && view.user.toString() === userId.toString()
    );
    
    if (!existingView) {
        this.views.push({ user: userId, ipAddress });
        return this.save();
    }
    return Promise.resolve(this);
};

doubtSchema.methods.toggleUpvote = function(userId) {
    const upvoteIndex = this.upvotes.findIndex(upvote => 
        upvote.user.toString() === userId.toString()
    );
    
    // Remove from downvotes if exists
    const downvoteIndex = this.downvotes.findIndex(downvote => 
        downvote.user.toString() === userId.toString()
    );
    if (downvoteIndex > -1) {
        this.downvotes.splice(downvoteIndex, 1);
    }
    
    if (upvoteIndex > -1) {
        // Remove upvote
        this.upvotes.splice(upvoteIndex, 1);
    } else {
        // Add upvote
        this.upvotes.push({ user: userId });
    }
    
    return this.save();
};

doubtSchema.methods.toggleDownvote = function(userId) {
    const downvoteIndex = this.downvotes.findIndex(downvote => 
        downvote.user.toString() === userId.toString()
    );
    
    // Remove from upvotes if exists
    const upvoteIndex = this.upvotes.findIndex(upvote => 
        upvote.user.toString() === userId.toString()
    );
    if (upvoteIndex > -1) {
        this.upvotes.splice(upvoteIndex, 1);
    }
    
    if (downvoteIndex > -1) {
        // Remove downvote
        this.downvotes.splice(downvoteIndex, 1);
    } else {
        // Add downvote
        this.downvotes.push({ user: userId });
    }
    
    return this.save();
};

doubtSchema.methods.toggleBookmark = function(userId) {
    const bookmarkIndex = this.bookmarks.findIndex(bookmark => 
        bookmark.user.toString() === userId.toString()
    );
    
    if (bookmarkIndex > -1) {
        // Remove bookmark
        this.bookmarks.splice(bookmarkIndex, 1);
    } else {
        // Add bookmark
        this.bookmarks.push({ user: userId });
    }
    
    return this.save();
};

doubtSchema.methods.addReport = function(userId, reason, description) {
    this.reports.push({
        user: userId,
        reason,
        description
    });
    this.reportCount += 1;
    
    // Auto-flag if too many reports
    if (this.reportCount >= 5) {
        this.moderationStatus = 'flagged';
    }
    
    return this.save();
};

doubtSchema.methods.markAsResolved = function(answerId) {
    this.isResolved = true;
    this.status = 'resolved';
    this.acceptedAnswer = answerId;
    return this.save();
};

module.exports = mongoose.model('Doubt', doubtSchema);