
function checkLine(name, count, unitPrice, countKey) {
  if (typeof name !== "string" || name.trim() === "") {
    return { error: "Type a name." };
  }

  if (
    typeof count !== "number" ||
    !Number.isInteger(count) ||
    count < 1
  ) {
    return { error: "Type a number." };
  }

  const line = {
    name: name.trim(),
    money: count * unitPrice
  };

  line[countKey] = count;

  return { line: line };
}

module.exports = { checkLine };
