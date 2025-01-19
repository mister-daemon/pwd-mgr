const CryptoJS = require('crypto-js');

export function encrypt(data, key) {
    return CryptoJS.AES.encrypt(data, key).toString();
}

export function decrypt(cipherText, key) {
    const bytes = CryptoJS.AES.decrypt(cipherText, key);
    return bytes.toString(CryptoJS.enc.Utf8);
}
