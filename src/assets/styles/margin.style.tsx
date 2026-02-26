export const marginStyle = (() => {
  const styles: Record<string, any> = {};
  for (let i = 5; i <= 100; i += 5) {
    styles[`mt${i}`] = { marginTop: i };
    styles[`mb${i}`] = { marginBottom: i };
    styles[`ml${i}`] = { marginLeft: i };
    styles[`mr${i}`] = { marginRight: i };
  }
  return styles;
})();