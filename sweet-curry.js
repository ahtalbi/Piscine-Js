function mult2(a) {
    return b => a * b;
}

function add3(a) {
    return b => c => a + b + c;
}

function sub4(a) {
    return b => c => d => a - b - c - d;
}