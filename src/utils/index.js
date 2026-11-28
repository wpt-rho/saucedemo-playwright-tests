function removeSlashUrl(url = "") {
    let newUrl = url;
    if (url.endsWith("/")) {
        newUrl = url.slice(0, -1);
    }
    return newUrl;
}

module.exports = {
    removeSlashUrl,
};