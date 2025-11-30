function sameAmount(str, r1, r2) {
    r1 = (/g/.test(r1.flags)) ? new RegExp(r1.source, r1.flags+"g") : r1;
    r2 = (/g/.test(r2.flags)) ? new RegExp(r2.source, r2.flags+"g") : r2;
    r1 = str.match(r1);
    r2 = str.match(r2);
    if ((r1||[]).length === 0 && (r2||[]).length === 0) return false;
    return (r1||[]).length === (r2||[]).length;
}

console.log(sameAmount("qqqqq", /q /, /qqqqqqq/))