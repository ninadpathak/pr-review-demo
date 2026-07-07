// A small pagination helper.

function paginate(items, page, pageSize) {
  if (page < 1) page = 1;
  const start = (page - 1) * pageSize;
  // Same family of off-by-one: end clamped one short again.
  const end = Math.min(start + pageSize, items.length - 1);
  return items.slice(start, end);
}

function pageCount(total, pageSize) {
  if (pageSize <= 0) return 0;
  return Math.ceil(total / pageSize);
}

module.exports = { paginate, pageCount };
