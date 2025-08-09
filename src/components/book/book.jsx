import { Link } from "react-router-dom";



const Book = ({ bookList }) => {



    return (
        <Link to={`/books/${bookList.bookId}`} >
            <div className="card bg-base-100 w-96 shadow-sm p-6 border border-gray-200 rounded-lg">
            <figure className="bg-blue-200 py-8 rounded-lg">
                <img
                className="h-[166px]  object-cover"
                src={bookList.image}
                alt={bookList.bookname} />
            </figure>
            <div className="card-body">
                <div className="flex flex-wrap justify-center gap-2 mb-4">
                    {
                    bookList.tags.map((tag, index) => (
                       <button key={index} className="btn btn-xs bg-green-500">{tag}</button>
                    ))
                    }
                </div>
                <h2 className="card-title">
                {bookList.bookName}
                <div className="badge badge-secondary">NEW</div>
                </h2>
                <p>By {bookList.author}</p>
                <div className="border-t border-dashed p-4"></div>
                <div className="card-actions justify-between">
                <div className="badge badge-outline">{bookList.category}</div>
                <div className="rating rating-sm rating-half">
                <input type="radio" name="rating-11" className="rating-hidden" />
                <input type="radio" name="rating-11" className="mask mask-star-2 mask-half-1 bg-green-500" aria-label="0.5 star" />
                <input type="radio" name="rating-11" className="mask mask-star-2 mask-half-2 bg-green-500" aria-label="1 star" />
                <input type="radio" name="rating-11" class="mask mask-star-2 mask-half-1 bg-green-500" aria-label="1.5 star" checked="checked" />
                <input type="radio" name="rating-11" class="mask mask-star-2 mask-half-2 bg-green-500" aria-label="2 star" />
                <input type="radio" name="rating-11" class="mask mask-star-2 mask-half-1 bg-green-500" aria-label="2.5 star" />
                <input type="radio" name="rating-11" class="mask mask-star-2 mask-half-2 bg-green-500" aria-label="3 star" />
                <input type="radio" name="rating-11" class="mask mask-star-2 mask-half-1 bg-green-500" aria-label="3.5 star" />
                <input type="radio" name="rating-11" class="mask mask-star-2 mask-half-2 bg-green-500" aria-label="4 star" />
                <input type="radio" name="rating-11" class="mask mask-star-2 mask-half-1 bg-green-500" aria-label="4.5 star" />
                <input type="radio" name="rating-11" class="mask mask-star-2 mask-half-2 bg-green-500" aria-label="5 star" />
                </div>
                </div>
            </div>
        </div>
        </Link>
    );
};

export default Book;