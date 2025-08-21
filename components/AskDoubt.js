// Ask Doubt Component - Multi-step form for posting new doubts
const AskDoubt = ({ currentUser, onSuccess }) => {
    // State management
    const [selectedSubject, setSelectedSubject] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        tags: '',
        difficulty: 'Medium'
    });
    const [uploadedFiles, setUploadedFiles] = useState([]);
    const [isDragging, setIsDragging] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState({});

    // Handle subject selection
    const handleSubjectSelect = (subject) => {
        setSelectedSubject(subject);
    };

    // Handle form input changes
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    // Form validation
    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.title.trim()) {
            newErrors.title = 'Title is required';
        } else if (formData.title.length < 10) {
            newErrors.title = 'Title must be at least 10 characters long';
        }
        
        if (!formData.description.trim()) {
            newErrors.description = 'Description is required';
        } else if (formData.description.length < 20) {
            newErrors.description = 'Description must be at least 20 characters long';
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Handle file upload
    const handleFileUpload = (files) => {
        const validFiles = Array.from(files).filter(file => {
            const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf', 'text/plain'];
            const maxSize = 5 * 1024 * 1024; // 5MB
            return validTypes.includes(file.type) && file.size <= maxSize;
        });

        const newFiles = validFiles.map(file => ({
            id: Date.now() + Math.random(),
            file,
            name: file.name,
            size: file.size,
            type: file.type,
            url: URL.createObjectURL(file)
        }));

        setUploadedFiles(prev => [...prev, ...newFiles]);
    };

    // Handle drag and drop
    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        handleFileUpload(e.dataTransfer.files);
    };

    // Remove uploaded file
    const removeFile = (fileId) => {
        setUploadedFiles(prev => prev.filter(file => file.id !== fileId));
    };

    // Format file size
    const formatFileSize = (bytes) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);
        
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            
            // Create new doubt object
            const newDoubt = {
                id: Date.now(),
                title: formData.title,
                description: formData.description,
                subject: selectedSubject.name,
                tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
                author: currentUser.name,
                authorAvatar: currentUser.avatar,
                timeAgo: 'Just now',
                views: 0,
                upvotes: 0,
                answers: 0,
                difficulty: formData.difficulty,
                isResolved: false,
                attachments: uploadedFiles.map(file => ({
                    name: file.name,
                    type: file.type,
                    size: file.size
                }))
            };
            
            // Add to sample data (in real app, this would be an API call)
            sampleData.doubts.unshift(newDoubt);
            
            alert('Doubt submitted successfully! 🎉');
            
            // Reset form
            setFormData({ title: '', description: '', tags: '', difficulty: 'Medium' });
            setUploadedFiles([]);
            setSelectedSubject(null);
            
            // Navigate back to dashboard
            if (onSuccess) onSuccess();
        }, 2000);
    };

    // Subject Card Component
    const SubjectCard = ({ subject, delay }) => (
        <div
            onClick={() => handleSubjectSelect(subject)}
            className={`glass-card rounded-xl p-6 cursor-pointer hover-glow transition-all duration-300 ${delay} group`}
        >
            <div className="flex items-center mb-4">
                <div className={`p-4 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-cyan-500/30 mr-4 pulse-glow group-hover:scale-110 transition-transform duration-300`}>
                    <i className={`${subject.icon} text-2xl ${subject.color}`}></i>
                </div>
                <div>
                    <h3 className={`text-xl font-semibold text-white text-glow group-hover:${subject.color} transition-colors duration-300`}>
                        {subject.name}
                    </h3>
                    <p className="text-sm text-gray-400">{subject.doubtCount} active doubts</p>
                </div>
            </div>
            <p className="text-gray-300 text-sm">{subject.description}</p>
        </div>
    );

    // If subject is selected, show the form
    if (selectedSubject) {
        return (
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="mb-8 fade-in">
                    <button
                        onClick={() => setSelectedSubject(null)}
                        className="flex items-center neon-blue hover:text-cyan-300 transition-colors duration-300 mb-4 btn-neon px-4 py-2 rounded-lg"
                    >
                        <i className="fas fa-arrow-left mr-2"></i>
                        Back to subjects
                    </button>
                    <h1 className="text-4xl font-bold text-white text-glow mb-2">
                        Ask a <span className={selectedSubject.color}>{selectedSubject.name}</span> Doubt
                    </h1>
                    <p className="text-gray-300 text-lg">Fill out the form below to submit your doubt to the community</p>
                </div>

                {/* Form */}
                <div className="glass-card rounded-xl p-8 slide-up">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Title Field */}
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-3">
                                Doubt Title *
                            </label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleInputChange}
                                placeholder="Write a clear, descriptive title for your doubt"
                                className={`w-full px-4 py-3 glass-card rounded-lg text-white placeholder-gray-400 focus:outline-none search-glow transition-all duration-300 ${
                                    errors.title ? 'border-red-500' : ''
                                }`}
                                maxLength="200"
                            />
                            {errors.title && (
                                <p className="text-red-400 text-sm mt-1">{errors.title}</p>
                            )}
                            <p className="text-gray-500 text-xs mt-1">
                                {formData.title.length}/200 characters
                            </p>
                        </div>

                        {/* Difficulty Level */}
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-3">
                                Difficulty Level
                            </label>
                            <div className="flex space-x-4">
                                {['Easy', 'Medium', 'Hard'].map(level => (
                                    <label key={level} className="flex items-center cursor-pointer">
                                        <input
                                            type="radio"
                                            name="difficulty"
                                            value={level}
                                            checked={formData.difficulty === level}
                                            onChange={handleInputChange}
                                            className="mr-2 text-cyan-400"
                                        />
                                        <span className={`text-sm ${
                                            level === 'Easy' ? 'text-green-400' :
                                            level === 'Medium' ? 'text-yellow-400' :
                                            'text-red-400'
                                        }`}>
                                            {level}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Description Field */}
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-3">
                                Detailed Description *
                            </label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleInputChange}
                                rows="6"
                                placeholder="Provide detailed information about your doubt. Include:&#10;• What you've tried so far&#10;• Where exactly you're stuck&#10;• Any specific concepts you need help with&#10;• Context or background information"
                                className={`w-full px-4 py-3 glass-card rounded-lg text-white placeholder-gray-400 focus:outline-none search-glow transition-all duration-300 ${
                                    errors.description ? 'border-red-500' : ''
                                }`}
                                maxLength="1000"
                            ></textarea>
                            {errors.description && (
                                <p className="text-red-400 text-sm mt-1">{errors.description}</p>
                            )}
                            <p className="text-gray-500 text-xs mt-1">
                                {formData.description.length}/1000 characters
                            </p>
                        </div>

                        {/* Tags Field */}
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-3">
                                Tags (comma-separated)
                            </label>
                            <input
                                type="text"
                                name="tags"
                                value={formData.tags}
                                onChange={handleInputChange}
                                placeholder="e.g., algebra, equations, quadratic, formula"
                                className="w-full px-4 py-3 glass-card rounded-lg text-white placeholder-gray-400 focus:outline-none search-glow transition-all duration-300"
                            />
                            <p className="text-gray-500 text-xs mt-1">
                                Add relevant tags to help others find your doubt
                            </p>
                        </div>

                        {/* Media Upload Section */}
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-3">
                                Attachments (Optional)
                            </label>
                            
                            {/* Upload Area */}
                            <div
                                className={`media-upload-area ${isDragging ? 'dragover' : ''}`}
                                onDragOver={handleDragOver}
                                onDragLeave={handleDragLeave}
                                onDrop={handleDrop}
                                onClick={() => document.getElementById('file-input').click()}
                            >
                                <div className="text-center">
                                    <i className="fas fa-cloud-upload-alt text-4xl neon-blue mb-4"></i>
                                    <p className="text-white font-medium mb-2">
                                        Drop files here or click to upload
                                    </p>
                                    <p className="text-gray-400 text-sm">
                                        Support: Images (JPG, PNG, GIF), PDF, Text files
                                    </p>
                                    <p className="text-gray-500 text-xs mt-1">
                                        Maximum file size: 5MB per file
                                    </p>
                                </div>
                                <input
                                    id="file-input"
                                    type="file"
                                    multiple
                                    accept="image/*,.pdf,.txt"
                                    onChange={(e) => handleFileUpload(e.target.files)}
                                    className="hidden"
                                />
                            </div>

                            {/* Uploaded Files Preview */}
                            {uploadedFiles.length > 0 && (
                                <div className="mt-4">
                                    <h4 className="text-sm font-medium text-gray-300 mb-3">
                                        Uploaded Files ({uploadedFiles.length})
                                    </h4>
                                    <div className="space-y-2">
                                        {uploadedFiles.map((file) => (
                                            <div key={file.id} className="flex items-center justify-between glass-card rounded-lg p-3">
                                                <div className="flex items-center">
                                                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-lg flex items-center justify-center mr-3">
                                                        <i className={`fas ${
                                                            file.type.startsWith('image/') ? 'fa-image' :
                                                            file.type === 'application/pdf' ? 'fa-file-pdf' :
                                                            'fa-file-alt'
                                                        } neon-blue`}></i>
                                                    </div>
                                                    <div>
                                                        <p className="text-white text-sm font-medium">{file.name}</p>
                                                        <p className="text-gray-400 text-xs">{formatFileSize(file.size)}</p>
                                                    </div>
                                                </div>
                                                
                                                <div className="flex items-center space-x-2">
                                                    {file.type.startsWith('image/') && (
                                                        <img
                                                            src={file.url}
                                                            alt={file.name}
                                                            className="media-preview w-8 h-8 object-cover"
                                                        />
                                                    )}
                                                    <button
                                                        type="button"
                                                        onClick={() => removeFile(file.id)}
                                                        className="text-red-400 hover:text-red-300 transition-colors duration-200"
                                                    >
                                                        <i className="fas fa-times"></i>
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Guidelines */}
                        <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                            <h4 className="text-blue-400 font-medium mb-2">
                                <i className="fas fa-lightbulb mr-2"></i>
                                Tips for a great doubt
                            </h4>
                            <ul className="text-sm text-gray-400 space-y-1">
                                <li>• Be specific and clear in your title</li>
                                <li>• Provide context and show what you've tried</li>
                                <li>• Use relevant tags to categorize your doubt</li>
                                <li>• Be respectful and follow community guidelines</li>
                            </ul>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex justify-end space-x-4 pt-4">
                            <button
                                type="button"
                                onClick={() => setSelectedSubject(null)}
                                className="px-6 py-3 glass-card rounded-lg text-gray-300 hover:text-white transition-all duration-300"
                                disabled={isSubmitting}
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover-scale pulse-glow transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? (
                                    <>
                                        <i className="fas fa-spinner fa-spin mr-2"></i>
                                        Submitting...
                                    </>
                                ) : (
                                    <>
                                        <i className="fas fa-paper-plane mr-2"></i>
                                        Submit Doubt
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        );
    }

    // Subject selection view
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header */}
            <div className="mb-8 fade-in">
                <h1 className="text-4xl font-bold text-white text-glow mb-2">Ask a Doubt</h1>
                <p className="text-gray-300 text-lg">Select a subject to get started with your question</p>
            </div>

            {/* Subject Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sampleData.subjects.map((subject, index) => (
                    <SubjectCard 
                        key={subject.id} 
                        subject={subject} 
                        delay={`delay-${(index + 1) * 100}`} 
                    />
                ))}
            </div>

            {/* Help Section */}
            <div className="mt-12 glass-card rounded-xl p-6 slide-up">
                <h3 className="text-xl font-semibold text-white text-glow mb-4">
                    <i className="fas fa-question-circle neon-blue mr-2"></i>
                    Need help choosing a subject?
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-400">
                    <div>
                        <p className="mb-2"><strong className="text-white">Mathematics:</strong> Algebra, Calculus, Geometry, Statistics</p>
                        <p className="mb-2"><strong className="text-white">Physics:</strong> Mechanics, Thermodynamics, Electromagnetism</p>
                        <p className="mb-2"><strong className="text-white">Chemistry:</strong> Organic, Inorganic, Physical Chemistry</p>
                        <p className="mb-2"><strong className="text-white">Biology:</strong> Cell Biology, Genetics, Ecology</p>
                    </div>
                    <div>
                        <p className="mb-2"><strong className="text-white">Computer Science:</strong> Programming, Algorithms, Data Structures</p>
                        <p className="mb-2"><strong className="text-white">English:</strong> Grammar, Literature, Writing</p>
                        <p className="mb-2"><strong className="text-white">History:</strong> World History, Ancient Civilizations</p>
                        <p className="mb-2"><strong className="text-white">Economics:</strong> Micro and Macroeconomics</p>
                    </div>
                </div>
            </div>
        </div>
    );
};