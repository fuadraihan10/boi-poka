const getStoredReadList = () => {
    try {
        const storedList = localStorage.getItem('readList');
        return storedList ? JSON.parse(storedList) : [];
    } catch (error) {
        console.error('Error reading from localStorage:', error);
        return [];
    }
}

const addStoredReadlist = (book) => {
    const storedList = getStoredReadList();
    
    // Check if book already exists in the list
    if (storedList.includes(book.bookId)) {
        alert('This book is already in your reading list!');
        return false;
    }
    
    // Add the book if it's not in the list
    storedList.push(book.bookId);
    localStorage.setItem('readList', JSON.stringify(storedList));
    return true;
}

export default addStoredReadlist;