import { useLoaderData, useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { addStoredReadlist, addToWishlist, isBookInReadList, isBookInWishlist } from '../utility/addtodb.js';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const BookDetails = () => {
    const { bookId } = useParams();
    const id = parseInt(bookId);
    const data = useLoaderData();
    const book = data.find((book) => book.bookId === id);
    
    const [isRead, setIsRead] = useState(false);
    const [isWishlisted, setIsWishlisted] = useState(false);

    // Check initial state from localStorage
    useEffect(() => {
        if (book) {
            setIsRead(isBookInReadList(book.bookId));
            setIsWishlisted(isBookInWishlist(book.bookId));
        }
    }, [book]);

    if (!book) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-800">Book not found</h2>
                    <button onClick={() => window.history.back()} className="btn btn-primary mt-4">
                        Go Back
                    </button>
                </div>
            </div>
        );
    }

    const handleMarkAsRead = (book) => {
        const success = addStoredReadlist(book);
        if (success) {
            setIsRead(true);
            toast.success('Book added to your reading list!', {
                position: "top-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
            });
        }
    };

    const handleAddToWishlist = (book) => {
        const success = addToWishlist(book);
        if (success) {
            setIsWishlisted(true);
            toast.success('Book added to your wishlist!', {
                position: "top-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
            });
        }
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <ToastContainer
                position="top-right"
                autoClose={2000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />
            <div className="card lg:card-side bg-base-100 shadow-xl">
                <figure className="lg:w-1/3">
                    <img 
                        src={book.image} 
                        alt={book.bookName} 
                        className="object-cover h-full w-full" 
                    />
                </figure>
                <div className="card-body lg:w-2/3">
                    <h2 className="card-title text-3xl font-bold">{book.bookName}</h2>
                    <p className="text-lg mb-4">Author: {book.author}</p>
                    <p className="text-gray-600">{book.review}</p>
                    <div className="mt-4 space-y-2">
                        <p><span className="font-semibold">Category:</span> {book.category}</p>
                        <p><span className="font-semibold">Tags:</span> {book.tags.map((tag, index) => (
                            <span key={index} className="badge badge-outline ml-2">{tag}</span>
                        ))}</p>
                        <p><span className="font-semibold">Publisher:</span> {book.publisher}</p>
                        <p><span className="font-semibold">Year:</span> {book.yearOfPublishing}</p>
                        <p><span className="font-semibold">Pages:</span> {book.totalPages}</p>
                        <p><span className="font-semibold">Rating:</span> 
                            <span className="text-yellow-500 ml-2">{'★'.repeat(Math.floor(book.rating))}</span>
                            <span className="text-gray-300">{'★'.repeat(5 - Math.floor(book.rating))}</span>
                            <span className="ml-2">({book.rating})</span>
                        </p>
                    </div>
                    <div className="card-actions justify-end mt-6 space-x-2">
                        <button 
                            onClick={() => handleMarkAsRead(book)} 
                            className={`btn ${isRead ? 'btn-success' : 'btn-primary'}`}
                            disabled={isRead}
                        >
                            {isRead ? '✓ Added to Read List' : 'Mark as Read'}
                        </button>
                        <button 
                            onClick={() => handleAddToWishlist(book)}
                            className={`btn ${isWishlisted ? 'btn-secondary' : 'btn-outline'}`}
                            disabled={isWishlisted}
                        >
                            {isWishlisted ? '♥ In Wishlist' : 'Add to Wishlist'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;