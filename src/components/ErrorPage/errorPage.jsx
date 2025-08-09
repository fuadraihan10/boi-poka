export default function ErrorPage() {
    return (
        <div className="min-h-screen bg-white flex items-center justify-center px-4">
            <div className="max-w-lg w-full text-center">
                <div className="mb-8">
                    <h1 className="text-9xl font-bold text-gray-800">404</h1>
                    <p className="text-2xl font-semibold text-gray-700 mt-4">Page Not Found</p>
                    <p className="text-gray-600 mt-4">Sorry, the page you're looking for doesn't exist or has been moved.</p>
                </div>
                
                <div className="space-y-4">
                    <button 
                        onClick={() => window.history.back()} 
                        className="btn btn-outline mr-4"
                    >
                        Go Back
                    </button>
                    
                    <a 
                        href="/" 
                        className="btn btn-primary"
                    >
                        Return Home
                    </a>
                </div>

                {/* Optional: Additional Help Links */}
                <div className="mt-8 text-gray-600">
                    <p>Need help? Try:</p>
                    <ul className="mt-2 space-y-2">
                        <li>
                            <a href="/search" className="text-primary hover:underline">
                                Search our site
                            </a>
                        </li>
                        <li>
                            <a href="/contact" className="text-primary hover:underline">
                                Contact support
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}