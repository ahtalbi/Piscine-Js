const citiesOnly = (arr) => arr.map(x => x.city);
const upperCasingStates = (arr) => arr.map(x => x.split(" ").map(v => String(v[0]).toUpperCase() + v.slice(1)).join(" "));
const fahrenheitToCelsius = (arr) => arr.map(x => String(Math.floor((+x.split("°")[0] - 32) * 5 / 9)) + "°C");
const trimTemp = arr =>
    arr.map(o => ({
        ...o,
        temperature: o.temperature.replace(/\s+/g, "")
    }));
const tempForecasts = arr =>
    trimTemp(arr).map(o => {
        const c = fahrenheitToCelsius([o.temperature])[0].replace("°C", "")
        const state = upperCasingStates([o.state])[0]
        return `${c}°Celsius in ${o.city}, ${state}`
    })
