import { useEffect, useState } from 'react';
import Book from '../book/book.jsx';

const Books = () => {
    const [bookList, setBookList] = useState([]);

    useEffect(() => {
        fetch('../../../public/data/booksData.json')
            .then(res => res.json())
            .then(data => setBookList(data))
    }, []); 

    return (
        <div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                {
                    
                    bookList.map((book, index) => (
                        console.log(book),
                        <Book key={index} bookList={book} />
                    ))

                }
            </div>
        </div>
    );
};

export default Books;