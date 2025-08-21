// Footer Component - Site-wide footer with links and information
const Footer = () => {
    const currentYear = new Date().getFullYear();
    
    const footerLinks = {
        product: [
            { name: 'Features', href: '#' },
            { name: 'Pricing', href: '#' },
            { name: 'API', href: '#' },
            { name: 'Documentation', href: '#' }
        ],
        company: [
            { name: 'About Us', href: '#' },
            { name: 'Careers', href: '#' },
            { name: 'Blog', href: '#' },
            { name: 'Press', href: '#' }
        ],
        support: [
            { name: 'Help Center', href: '#' },
            { name: 'Contact Us', href: '#' },
            { name: 'Community', href: '#' },
            { name: 'Status', href: '#' }
        ],
        legal: [
            { name: 'Privacy Policy', href: '#' },
            { name: 'Terms of Service', href: '#' },
            { name: 'Cookie Policy', href: '#' },
            { name: 'GDPR', href: '#' }
        ]
    };

    const socialLinks = [
        { name: 'Facebook', icon: 'fab fa-facebook-f', href: '#' },
        { name: 'Twitter', icon: 'fab fa-twitter', href: '#' },
        { name: 'Instagram', icon: 'fab fa-instagram', href: '#' },
        { name: 'LinkedIn', icon: 'fab fa-linkedin-in', href: '#' },
        { name: 'YouTube', icon: 'fab fa-youtube', href: '#' },
        { name: 'Discord', icon: 'fab fa-discord', href: '#' }
    ];

    return (
        <footer className="footer mt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
                    {/* Brand Section */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center mb-4">
                            <i className="fas fa-graduation-cap text-3xl neon-blue mr-3 pulse-glow"></i>
                            <span className="text-2xl font-bold text-white text-glow">Doubt Solver</span>
                        </div>
                        <p className="text-gray-400 mb-6 max-w-md">
                            Empowering students to learn together, grow together. Join our community of learners 
                            and educators making education accessible for everyone.
                        </p>
                        
                        {/* Newsletter Signup */}
                        <div className="mb-6">
                            <h4 className="text-white font-semibold mb-3">Stay Updated</h4>
                            <div className="flex">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="flex-1 px-4 py-2 glass-card rounded-l-lg text-white placeholder-gray-400 focus:outline-none search-glow transition-all duration-300"
                                />
                                <button className="px-6 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-r-lg hover-scale transition-all duration-300">
                                    <i className="fas fa-paper-plane"></i>
                                </button>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div>
                            <h4 className="text-white font-semibold mb-3">Follow Us</h4>
                            <div className="flex space-x-3">
                                {socialLinks.map((social) => (
                                    <a
                                        key={social.name}
                                        href={social.href}
                                        className="footer-social"
                                        aria-label={social.name}
                                    >
                                        <i className={social.icon}></i>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Product Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Product</h4>
                        <ul className="space-y-2">
                            {footerLinks.product.map((link) => (
                                <li key={link.name}>
                                    <a href={link.href} className="footer-link text-sm">
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Company</h4>
                        <ul className="space-y-2">
                            {footerLinks.company.map((link) => (
                                <li key={link.name}>
                                    <a href={link.href} className="footer-link text-sm">
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Support</h4>
                        <ul className="space-y-2">
                            {footerLinks.support.map((link) => (
                                <li key={link.name}>
                                    <a href={link.href} className="footer-link text-sm">
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                        
                        {/* Contact Info */}
                        <div className="mt-6">
                            <div className="flex items-center text-gray-400 text-sm mb-2">
                                <i className="fas fa-envelope mr-2 neon-blue"></i>
                                support@doubtsolver.com
                            </div>
                            <div className="flex items-center text-gray-400 text-sm">
                                <i className="fas fa-phone mr-2 neon-green"></i>
                                +1 (555) 123-4567
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="border-t border-gray-700 mt-12 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        {/* Copyright */}
                        <div className="text-gray-400 text-sm mb-4 md:mb-0">
                            © {currentYear} Doubt Solver. All rights reserved.
                        </div>

                        {/* Legal Links */}
                        <div className="flex flex-wrap justify-center md:justify-end space-x-6">
                            {footerLinks.legal.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="footer-link text-sm"
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Additional Info */}
                    <div className="mt-6 pt-6 border-t border-gray-800">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
                            <div>
                                <h5 className="text-white font-medium mb-2">
                                    <i className="fas fa-shield-alt neon-blue mr-2"></i>
                                    Secure & Private
                                </h5>
                                <p className="text-gray-400 text-sm">
                                    Your data is protected with enterprise-grade security
                                </p>
                            </div>
                            <div>
                                <h5 className="text-white font-medium mb-2">
                                    <i className="fas fa-users neon-green mr-2"></i>
                                    Community Driven
                                </h5>
                                <p className="text-gray-400 text-sm">
                                    Built by students, for students worldwide
                                </p>
                            </div>
                            <div>
                                <h5 className="text-white font-medium mb-2">
                                    <i className="fas fa-clock neon-yellow mr-2"></i>
                                    24/7 Support
                                </h5>
                                <p className="text-gray-400 text-sm">
                                    Get help whenever you need it, day or night
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Back to Top Button */}
            <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="fixed bottom-20 left-4 w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white hover-scale pulse-glow transition-all duration-300 z-50"
                aria-label="Back to top"
            >
                <i className="fas fa-arrow-up"></i>
            </button>
        </footer>
    );
};