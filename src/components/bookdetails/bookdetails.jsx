import { useLoaderData, useParams } from 'react-router-dom';
import addStoredReadlist from '../utility/addtodb.js';

const BookDetails = () => {
    const { bookId } = useParams();
    const id = parseInt(bookId);
    const data = useLoaderData();
    const book = data.find((book) => book.bookId === id);

    if (!book) {
        return <div className="text-center py-10">Book not found</div>;
    }
    const handleMarkasread = (book) => {
        addStoredReadlist(book);
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="card lg:card-side bg-base-100 shadow-xl">
                <figure className="lg:w-1/3">
                    <img src={book.image} alt={book.bookName} className="object-cover h-full w-full" />
                </figure>
                <div className="card-body lg:w-2/3">
                    <h2 className="card-title text-3xl font-bold">{book.bookName}</h2>
                    <p className="text-lg mb-4">Author: {book.author}</p>
                    <p className="text-gray-600">{book.review}</p>
                    <div className="mt-4 space-y-2">
                        <p><span className="font-semibold">Category:</span> {book.category}</p>
                        <p><span className="font-semibold">Tags:</span> {book.tags.join(', ')}</p>
                        <p><span className="font-semibold">Publisher:</span> {book.publisher}</p>
                        <p><span className="font-semibold">Year:</span> {book.yearOfPublishing}</p>
                        <p><span className="font-semibold">Pages:</span> {book.totalPages}</p>
                        <p><span className="font-semibold">Rating:</span> {book.rating}/5</p>
                    </div>
                    <div className="card-actions justify-end mt-6">
                        <button onClick={() => {handleMarkasread(book)}} className="btn btn-primary">mark as read</button>
                        <button className="btn btn-primary">add to wishlist</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;