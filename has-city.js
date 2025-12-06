function hasCity(country, cities) {
    return function city(str) {
        for (let v of cities) {
            if (v === str) return `${str} is a city from ${country}`;
        }
        return `${str} is not a city from ${country}`;
    }
}