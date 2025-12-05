const filterShortStateName = arr =>
    arr.filter(x => x.length < 7)

const filterStartVowel = arr =>
    arr.filter(x => /^[aeiou]/i.test(x))

const filter5Vowels = arr =>
    arr.filter(x => (x.match(/[aeiou]/gi) || []).length >= 5)

const filter1DistinctVowel = arr =>
    arr.filter(x => new Set((x.toLowerCase().match(/[aeiou]/g) || [])).size === 1)

const multiFilter = arr =>
    arr.filter(o =>
        o.capital.length >= 8 &&
        !/^[aeiou]/i.test(o.name) &&
        /[aeiou]/i.test(o.tag) &&
        o.region !== "South"
    )
