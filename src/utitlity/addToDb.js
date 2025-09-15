const getStoredBook = () => {

    const storedBookSTR = localStorage.getItem('wishList');
    if (storedBookSTR) {
        const storedBookData = JSON.parse(storedBookSTR);
        return storedBookData;
    }
    else {
        return [];
    }

};


const addToStoredDB = (id) => {
    const storedBookData = getStoredBook(id);

    if (storedBookData.includes(id)) {
        alert('Bhai ai ID already exist!')
    }
    else {
        storedBookData.push(id);
        const data = JSON.stringify(storedBookData);
        localStorage.setItem('wishList', data);
    }
};

export { addToStoredDB, getStoredBook };