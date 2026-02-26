export const radiusStyle = (() => {
  const styles: Record<string, any> = {};
  for (let i = 2; i <= 50; i += 2) {
    styles[`br${i}`] = { borderRadius: i };
  }
  return styles;
})();
