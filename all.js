async function all(promises) {
  let res = {}
  
  for (let k in promises) {
    res[k] = await promises[k];
  }
  
  return res
}