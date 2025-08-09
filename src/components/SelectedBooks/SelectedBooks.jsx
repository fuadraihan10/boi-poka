import { useState, useEffect } from 'react';
import { getStoredReadList, getStoredWishlist}from '../utility/addtodb';
import { Link } from 'react-router-dom';

const SelectedBooks = () => {
    const [activeTab, setActiveTab] = useState('readlist');
    const [readBooks, setReadBooks] = useState([]);
    const [wishlistBooks, setWishlistBooks] = useState([]);

    useEffect(() => {
        // Load books when component mounts
        loadBooks();
    }, []);

    const loadBooks = () => {
        setReadBooks(getStoredReadList());
        setWishlistBooks(getStoredWishlist());
    };

    const handleRemoveBook = (bookId, type) => {
        if (type === 'readlist') {
            const updatedBooks = readBooks.filter(book => book.bookId !== bookId);
            setReadBooks(updatedBooks);
            // Update localStorage
            localStorage.setItem('readList', JSON.stringify(updatedBooks));
        } else {
            const updatedBooks = wishlistBooks.filter(book => book.bookId !== bookId);
            setWishlistBooks(updatedBooks);
            // Update localStorage
            localStorage.setItem('wishlist', JSON.stringify(updatedBooks));
        }
    };

    const renderBookCard = (book, type) => (
        <div key={book.bookId} className="card lg:card-side bg-base-100 shadow-xl mb-4">
            <figure className="lg:w-48">
                <img 
                    src={book.image} 
                    alt={book.bookName} 
                    className="h-full w-full object-cover"
                />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{book.bookName}</h2>
                <p className="text-gray-600">By {book.author}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                    {book.tags.map((tag, index) => (
                        <span key={index} className="badge badge-outline">{tag}</span>
                    ))}
                </div>
                <div className="card-actions justify-end mt-4">
                    <Link to={`/books/${book.bookId}`} className="btn btn-primary btn-sm">
                        View Details
                    </Link>
                    <button 
                        onClick={() => handleRemoveBook(book.bookId, type)}
                        className="btn btn-error btn-sm"
                    >
                        Remove
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-center mb-8">My Selected Books</h1>
            
            <div className="tabs tabs-boxed justify-center mb-6">
                <button 
                    className={`tab tab-lg ${activeTab === 'readlist' ? 'tab-active' : ''}`}
                    onClick={() => setActiveTab('readlist')}
                >
                    Reading List ({readBooks.length})
                </button>
                <button 
                    className={`tab tab-lg ${activeTab === 'wishlist' ? 'tab-active' : ''}`}
                    onClick={() => setActiveTab('wishlist')}
                >
                    Wishlist ({wishlistBooks.length})
                </button>
            </div>

            <div className="mt-6">
                {activeTab === 'readlist' && (
                    <div>
                        {readBooks.length === 0 ? (
                            <p className="text-center text-gray-500">No books in your reading list yet.</p>
                        ) : (
                            readBooks.map(book => renderBookCard(book, 'readlist'))
                        )}
                    </div>
                )}

                {activeTab === 'wishlist' && (
                    <div>
                        {wishlistBooks.length === 0 ? (
                            <p className="text-center text-gray-500">No books in your wishlist yet.</p>
                        ) : (
                            wishlistBooks.map(book => renderBookCard(book, 'wishlist'))
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default SelectedBooks;
