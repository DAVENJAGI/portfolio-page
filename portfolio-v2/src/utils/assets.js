export const asset = (src) =>
  !src ? '' : /^(https?:|data:|\/\/)/.test(src) ? src : import.meta.env.BASE_URL + src.replace(/^\//, '');
