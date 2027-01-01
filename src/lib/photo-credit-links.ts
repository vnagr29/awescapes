// Stable one-to-one anchors allow short credits beside photos without losing
// authorship, source, license or modification information.
export function photoCreditId(src: string) {
  return src.replace(/^\/images\//, "").replace(/\.webp$/, "").replaceAll("/", "-");
}
export function photoCreditHref(src: string) {
  return "/photo-credits#" + photoCreditId(src);
}
