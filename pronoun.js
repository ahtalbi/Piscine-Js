function pronoun(str) {
    str = str.replace(/\n|,/g, ' ');
    const words = str.toLowerCase().split(' ').filter(w => w);
    const prs = new Set(["i", "you", "he", "she", "it", "they", "we"]);
    const res = {};

    for (let i = 0; i < words.length; i++) {
        if (prs.has(words[i])) {
            if (!res[words[i]]) res[words[i]] = { word: [], count: 0 };

            if (!prs.has(words[i + 1]) && words[i + 1]) {
                res[words[i]].word.push(words[i + 1]);
            }

            res[words[i]].count++;
        }
    }

    return res;
}


console.log(pronoun('we will rock you'));
