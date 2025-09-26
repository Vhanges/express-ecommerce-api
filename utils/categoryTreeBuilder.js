// Recursively format the category so the front-end will easily display the categories

function buildTree(categories, parentId = null, visited = new Set()) {
if (visited.has(String(parentId))) {
    return [];
}

visited.add(String(parentId));

return categories
    .filter(cat => String(cat.parentCategory) === String(parentId))
    .map(cat => ({
    _id: cat._id,
    name: cat.name,
    parentCategory: cat.parentCategory,
    subCategories: buildTree(categories, cat._id, visited)
    }));
}


module.exports = buildTree;