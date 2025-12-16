async function all(promises) {
  const res = {}
  
  for (let k in promises) {
    res[k] = await promises[k];
  }
  
  return res
}