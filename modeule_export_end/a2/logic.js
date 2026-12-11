module.exports = (token) => {
    return token.sort(() => Math.random() - .5);
}

