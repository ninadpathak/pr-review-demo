// A small pagination helper. The existing test suite covers the common cases;
// the interesting bugs live at the boundaries (last page, exact multiples, page 0).

/**
 * Return the slice of `items` for a 1-based page.
 * @param {Array} items
 * @param {number} page  1-based page number
 * @param {number} pageSize
 * @returns {Array}
 */
function paginate(items, page, pageSize) {
  if (page < 1) page = 1;
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  return items.slice(start, end);
}

/**
 * Total number of pages for `total` items at `pageSize` per page.
 */
function pageCount(total, pageSize) {
  if (pageSize <= 0) return 0;
  return Math.ceil(total / pageSize);
}

module.exports = { paginate, pageCount };
