

const Book = ({ bookList }) => {



    return (
        <div className="card bg-base-100 w-96 shadow-sm p-6 border border-gray-200 rounded-lg">
            <figure className="bg-blue-200 py-8 rounded-lg">
                <img
                className="h-[166px]  object-cover"
                src={bookList.image}
                alt={bookList.bookname} />
            </figure>
            <div className="card-body">
                <h2 className="card-title">
                {bookList.bookName}
                <div className="badge badge-secondary">NEW</div>
                </h2>
                <p>{bookList.author}</p>
                <div className="card-actions justify-end">
                <div className="badge badge-outline">Fashion</div>
                <div className="badge badge-outline">Products</div>
                </div>
            </div>
        </div>
    );
};

export default Book;