export const getArchitects = () => [[...document.getElementsByTagName("a")], [...document.getElementsByTagName("span")]];
export const getClassical = () => [[...document.querySelectorAll("a.classical")], [...document.querySelectorAll("a:not(.classical)")]];
export const getActive = () => [[...document.querySelectorAll("a.classical.active")], [...document.querySelectorAll("a:not(.classical.active)")]];
export const getBonannoPisano = () => [document.getElementById("BonannoPisano"), [...document.querySelectorAll("a.classical.active")]];