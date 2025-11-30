function sameAmount(str, r1, r2) {
    r1 = (/g/.test(r1.flags)) ? new RegExp(r1.source, r1.flags+"g") : r1;
    r2 = (/g/.test(r2.flags)) ? new RegExp(r2.source, r2.flags+"g") : r2;
    return (str.match(r1)||[]).length === (str.match(r2)||[]).length;
}