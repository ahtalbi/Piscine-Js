async function isWinner(contry) {
    try {
        const country = await db.getWinner(contry);
        const res = await db.getResults(country.id);
        if (country.continent !== 'Europe') {
            return `${country.name} is not what we are looking for because of the continent`;
        }
        if (res.length < 3) {
            return `${country.name} is not what we are looking for because of the number of times it was champion`;
        }

        const years = res.map(r => r.year).join(', ');
        const scores = res.map(r => r.score).join(', ');

        return `${country.name} won the FIFA World Cup in ${years} winning by ${scores}`;
    } catch (err) {
        return `${contry} never was a winner`;
    }
}
