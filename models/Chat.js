// Chat Model
const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
    content: {
        type: String,
        required: [true, 'Message content is required'],
        maxlength: [1000, 'Message cannot exceed 1000 characters']
    },
    sender: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    messageType: {
        type: String,
        enum: ['text', 'image', 'file', 'system'],
        default: 'text'
    },
    attachments: [{
        filename: String,
        originalName: String,
        mimetype: String,
        size: Number,
        url: String
    }],
    isEdited: {
        type: Boolean,
        default: false
    },
    editedAt: Date,
    readBy: [{
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        readAt: {
            type: Date,
            default: Date.now
        }
    }],
    reactions: [{
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        emoji: String,
        createdAt: {
            type: Date,
            default: Date.now
        }
    }],
    replyTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Message'
    }
}, {
    timestamps: true
});

const chatRoomSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Chat room name is required'],
        trim: true,
        maxlength: [100, 'Room name cannot exceed 100 characters']
    },
    description: {
        type: String,
        maxlength: [500, 'Description cannot exceed 500 characters']
    },
    type: {
        type: String,
        enum: ['public', 'private', 'direct', 'teacher', 'subject'],
        default: 'public'
    },
    subject: {
        type: String,
        enum: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'English', 'History', 'Economics']
    },
    participants: [{
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        role: {
            type: String,
            enum: ['member', 'moderator', 'admin'],
            default: 'member'
        },
        joinedAt: {
            type: Date,
            default: Date.now
        },
        lastSeen: {
            type: Date,
            default: Date.now
        },
        isOnline: {
            type: Boolean,
            default: false
        }
    }],
    messages: [messageSchema],
    settings: {
        allowFileUploads: { type: Boolean, default: true },
        maxParticipants: { type: Number, default: 100 },
        isArchived: { type: Boolean, default: false },
        requireApproval: { type: Boolean, default: false }
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    lastActivity: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Virtual for participant count
chatRoomSchema.virtual('participantCount').get(function() {
    return this.participants ? this.participants.length : 0;
});

// Virtual for online participant count
chatRoomSchema.virtual('onlineCount').get(function() {
    return this.participants ? this.participants.filter(p => p.isOnline).length : 0;
});

// Virtual for unread message count (per user)
chatRoomSchema.virtual('unreadCount').get(function() {
    // This would be calculated per user in the API
    return 0;
});

// Indexes
chatRoomSchema.index({ type: 1 });
chatRoomSchema.index({ subject: 1 });
chatRoomSchema.index({ 'participants.user': 1 });
chatRoomSchema.index({ lastActivity: -1 });
chatRoomSchema.index({ createdAt: -1 });

// Message indexes
messageSchema.index({ sender: 1 });
messageSchema.index({ createdAt: -1 });

// Pre-save middleware
chatRoomSchema.pre('save', function(next) {
    this.lastActivity = new Date();
    next();
});

// Methods
chatRoomSchema.methods.addParticipant = function(userId, role = 'member') {
    const existingParticipant = this.participants.find(p => 
        p.user.toString() === userId.toString()
    );
    
    if (!existingParticipant) {
        this.participants.push({
            user: userId,
            role,
            joinedAt: new Date(),
            lastSeen: new Date(),
            isOnline: true
        });
    }
    
    return this.save();
};

chatRoomSchema.methods.removeParticipant = function(userId) {
    this.participants = this.participants.filter(p => 
        p.user.toString() !== userId.toString()
    );
    return this.save();
};

chatRoomSchema.methods.updateParticipantStatus = function(userId, isOnline) {
    const participant = this.participants.find(p => 
        p.user.toString() === userId.toString()
    );
    
    if (participant) {
        participant.isOnline = isOnline;
        participant.lastSeen = new Date();
    }
    
    return this.save();
};

chatRoomSchema.methods.addMessage = function(messageData) {
    this.messages.push(messageData);
    this.lastActivity = new Date();
    return this.save();
};

chatRoomSchema.methods.markMessageAsRead = function(messageId, userId) {
    const message = this.messages.id(messageId);
    if (message) {
        const existingRead = message.readBy.find(r => 
            r.user.toString() === userId.toString()
        );
        
        if (!existingRead) {
            message.readBy.push({ user: userId });
        }
    }
    return this.save();
};

chatRoomSchema.methods.addReaction = function(messageId, userId, emoji) {
    const message = this.messages.id(messageId);
    if (message) {
        // Remove existing reaction from this user
        message.reactions = message.reactions.filter(r => 
            r.user.toString() !== userId.toString()
        );
        
        // Add new reaction
        message.reactions.push({
            user: userId,
            emoji
        });
    }
    return this.save();
};

chatRoomSchema.methods.getUnreadCount = function(userId) {
    const participant = this.participants.find(p => 
        p.user.toString() === userId.toString()
    );
    
    if (!participant) return 0;
    
    const unreadMessages = this.messages.filter(message => {
        const isRead = message.readBy.some(r => 
            r.user.toString() === userId.toString()
        );
        return !isRead && message.createdAt > participant.lastSeen;
    });
    
    return unreadMessages.length;
};

// Static methods
chatRoomSchema.statics.findPublicRooms = function() {
    return this.find({ type: 'public', 'settings.isArchived': false })
        .populate('participants.user', 'name avatar')
        .sort({ lastActivity: -1 });
};

chatRoomSchema.statics.findUserRooms = function(userId) {
    return this.find({ 
        'participants.user': userId,
        'settings.isArchived': false
    })
    .populate('participants.user', 'name avatar')
    .sort({ lastActivity: -1 });
};

chatRoomSchema.statics.findTeacherRooms = function() {
    return this.find({ 
        type: 'teacher',
        'settings.isArchived': false
    })
    .populate('participants.user', 'name avatar role')
    .sort({ lastActivity: -1 });
};

const ChatRoom = mongoose.model('ChatRoom', chatRoomSchema);
const Message = mongoose.model('Message', messageSchema);

module.exports = { ChatRoom, Message };