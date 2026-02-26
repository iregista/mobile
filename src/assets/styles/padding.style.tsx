export const paddingStyle = (() => {
  const styles: Record<string, any> = {};
  for (let i = 5; i <= 100; i += 5) {
    styles[`pt${i}`] = { paddingTop: i };
    styles[`pb${i}`] = { paddingBottom: i };
    styles[`pl${i}`] = { paddingLeft: i };
    styles[`pr${i}`] = { paddingRight: i };
  }
  return styles;
})();