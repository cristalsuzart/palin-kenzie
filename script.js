function isPalindrome(str){
    const normalized = str.toLowerCase().replace(/[^a-záàâãéèêíïóôõöúçñ]/g, "");
    const reversed = normalized.split("").reverse().join("");
    return normalized === reversed;
}

function arrayMaxMin(arr){
    const min = Math.min(...arr);
    const max = Math.max(...arr);
    return [min, max];
}
