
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
    

    const isBookInList = storedList.some(item => item.bookId === book.bookId);
    if (isBookInList) {
        alert('This book is already in your reading list!');
        return false;
    }
    
    
    storedList.push(book);
    localStorage.setItem('readList', JSON.stringify(storedList));
    return true;
}


const getStoredWishlist = () => {
    try {
        const storedWishlist = localStorage.getItem('wishlist');
        return storedWishlist ? JSON.parse(storedWishlist) : [];
    } catch (error) {
        console.error('Error reading from localStorage:', error);
        return [];
    }
}

const addToWishlist = (book) => {
    const storedWishlist = getStoredWishlist();
    

    const isBookInWishlist = storedWishlist.some(item => item.bookId === book.bookId);
    if (isBookInWishlist) {
        alert('This book is already in your wishlist!');
        return false;
    }
    

    storedWishlist.push(book);
    localStorage.setItem('wishlist', JSON.stringify(storedWishlist));
    return true;
}


const isBookInReadList = (bookId) => {
    const readList = getStoredReadList();
    return readList.some(item => item.bookId === bookId);
}

const isBookInWishlist = (bookId) => {
    const wishlist = getStoredWishlist();
    return wishlist.some(item => item.bookId === bookId);
}

export { 
    getStoredReadList, 
    addStoredReadlist, 
    getStoredWishlist, 
    addToWishlist,
    isBookInReadList,
    isBookInWishlist 
};