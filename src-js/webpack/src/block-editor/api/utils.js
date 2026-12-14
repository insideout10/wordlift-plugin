export function mergeArray (a1, a2) {
  const newArray = a1.splice(0);

  for (let i = 0; i < a2.length; i++) {
    if (-1 === a1.indexOf(a2[i])) newArray.push(a2[i]);
  }

  return newArray;
}

export function makeEntityAnnotationsSelector (entity) {
  return Object.keys(entity.annotations)
    .join("|");
}
