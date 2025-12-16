let arg = process.argv[2];

let result = arg
    .split(' ')
    .map(word => {
        let mid = Math.ceil(word.length / 2);
        return word.slice(mid) + word.slice(0, mid);
    })
    .join(' ');

console.log(result);