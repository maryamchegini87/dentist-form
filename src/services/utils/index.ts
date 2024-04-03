export const bToA = (obj: object) => {
  return btoa(unescape(encodeURIComponent(JSON.stringify(obj))));
};

export const aToB = (data: string) => {
  return JSON.parse(decodeURIComponent(escape(atob(data))));
};
