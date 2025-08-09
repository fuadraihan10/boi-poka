import React from 'react';
import { useParams } from 'react-router-dom';

const Bookdetails = () => {
    const { bookId } = useParams();

    return (
        <div>
            Bookdetails : {bookId}
        </div>
    );
};

export default Bookdetails;