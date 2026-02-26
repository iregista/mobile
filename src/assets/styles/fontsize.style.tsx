export const fontsizeStyle = (() => {
  const styles: Record<string, any> = {};

  for (let i = 8; i <= 100; i += 2) {
    styles[`fs${i}`] = { fontSize: i };
  }

  return styles;
})();