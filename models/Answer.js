// Answer Model
const mongoose = require('mongoose');

const answerSchema = new mongoose.Schema({
    content: {
        type: String,
        required: [true, 'Answer content is required'],
        maxlength: [5000, 'Answer cannot exceed 5000 characters']
    },
    doubt: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Doubt',
        required: true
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
    isAccepted: {
        type: Boolean,
        default: false
    },
    acceptedAt: Date,
    replies: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Reply'
    }],
    reports: [{
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        reason: {
            type: String,
            enum: ['spam', 'inappropriate', 'incorrect', 'plagiarism', 'other']
        },
        description: String,
        createdAt: {
            type: Date,
            default: Date.now
        }
    }],
    reportCount: {
        type: Number,
        default: 0
    },
    moderationStatus: {
        type: String,
        enum: ['pending', 'approved', 'rejected', 'flagged'],
        default: 'approved'
    },
    helpfulCount: {
        type: Number,
        default: 0
    },
    qualityScore: {
        type: Number,
        default: 0,
        min: 0,
        max: 100
    }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Virtual for upvote count
answerSchema.virtual('upvoteCount').get(function() {
    return this.upvotes ? this.upvotes.length : 0;
});

// Virtual for downvote count
answerSchema.virtual('downvoteCount').get(function() {
    return this.downvotes ? this.downvotes.length : 0;
});

// Virtual for net votes (upvotes - downvotes)
answerSchema.virtual('netVotes').get(function() {
    return this.upvoteCount - this.downvoteCount;
});

// Virtual for time ago
answerSchema.virtual('timeAgo').get(function() {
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

// Indexes
answerSchema.index({ doubt: 1 });
answerSchema.index({ author: 1 });
answerSchema.index({ createdAt: -1 });
answerSchema.index({ isAccepted: 1 });
answerSchema.index({ qualityScore: -1 });

// Pre-save middleware to calculate quality score
answerSchema.pre('save', function(next) {
    // Calculate quality score based on various factors
    let score = 50; // Base score
    
    // Length factor (longer answers tend to be more detailed)
    if (this.content.length > 500) score += 10;
    if (this.content.length > 1000) score += 10;
    
    // Upvote factor
    score += Math.min(this.upvoteCount * 5, 30);
    
    // Downvote penalty
    score -= Math.min(this.downvoteCount * 10, 30);
    
    // Accepted answer bonus
    if (this.isAccepted) score += 20;
    
    // Attachments bonus (shows effort)
    if (this.attachments && this.attachments.length > 0) score += 5;
    
    // Ensure score is within bounds
    this.qualityScore = Math.max(0, Math.min(100, score));
    
    next();
});

// Methods
answerSchema.methods.toggleUpvote = function(userId) {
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

answerSchema.methods.toggleDownvote = function(userId) {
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

answerSchema.methods.markAsAccepted = function() {
    this.isAccepted = true;
    this.acceptedAt = new Date();
    return this.save();
};

answerSchema.methods.addReport = function(userId, reason, description) {
    this.reports.push({
        user: userId,
        reason,
        description
    });
    this.reportCount += 1;
    
    // Auto-flag if too many reports
    if (this.reportCount >= 3) {
        this.moderationStatus = 'flagged';
    }
    
    return this.save();
};

answerSchema.methods.markAsHelpful = function() {
    this.helpfulCount += 1;
    return this.save();
};

module.exports = mongoose.model('Answer', answerSchema);