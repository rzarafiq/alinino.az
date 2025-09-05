import api from './instance';

// 1. categoryIdToNameMap obyektini serverdən yükləmək üçün funksiya
const loadCategoryIdToNameMap = async () => {
  try {
    const response = await api.get('/categories');
    const categories = response.data;
    const map = {};

    if (Array.isArray(categories)) {
      categories.forEach((cat) => {
        if (cat.id !== undefined && cat.id !== null && cat.category) {
          map[cat.id] = cat.category;
        } else {
          console.warn(
            "Kateqoriya obyektində 'id' və ya 'category' sahəsi çatışmır:",
            cat
          );
        }
      });
    } else {
      console.error(
        'API-dən gələn kateqoriyalar massiv formatında deyil:',
        categories
      );
    }

    console.log('Loaded categoryIdToNameMap:', map);
    return map;
  } catch (error) {
    console.error('Failed to load category map:', error);
    return {};
  }
};

let cachedCategoryIdToNameMap = null;

export const getAllCategories = async () => {
  try {
    const response = await api.get('/categories');
    return response.data;
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
};

export const getAllProducts = async () => {
  try {
    const response = await api.get('/products');
    return response.data;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
};

// 3. fetchProductsByCategory funksiyasını yeniləyin
export const fetchProductsByCategory = async (categoryId) => {
  if (!categoryId) {
    console.warn('fetchProductsByCategory called without a categoryId');
    return [];
  }

  try {
    // 4. categoryIdToNameMap-i hər dəfə yükləmək əvəzinə cache-ləyin
    if (!cachedCategoryIdToNameMap) {
      cachedCategoryIdToNameMap = await loadCategoryIdToNameMap();
    }

    console.log(`Fetching products for category ID: ${categoryId}`);
    const response = await api.get(`/products`, {
      params: {
        categoryId: categoryId,
      },
    });
    console.log(`Response for category ID ${categoryId}:`, response.data);

    // API-dən gələn cavab obyektdir, massiv deyil
    if (
      typeof response.data === 'object' &&
      response.data !== null &&
      !Array.isArray(response.data)
    ) {
      // Kateqoriya adına əsasən məhsulları çıxar
      const categoryName = cachedCategoryIdToNameMap[categoryId];
      if (categoryName && Array.isArray(response.data[categoryName])) {
        console.log(
          `Extracted ${response.data[categoryName].length} products for category ${categoryName} (ID: ${categoryId})`
        );
        return response.data[categoryName];
      } else {
        console.warn(
          `No products found for category name '${categoryName}' (ID: ${categoryId}) in response.`,
          response.data
        );
        return [];
      }
    } else if (Array.isArray(response.data)) {
      console.log(
        `Direct array response for category ID ${categoryId}:`,
        response.data.length
      );
      return response.data;
    } else {
      console.warn(
        `Unexpected response format for category ID ${categoryId}:`,
        response.data
      );
      return [];
    }
  } catch (error) {
    console.error(
      `Error fetching products for category ID ${categoryId}:`,
      error
    );
    return [];
  }
};

export const buildCategoryHierarchy = (categories) => {
  if (!Array.isArray(categories)) {
    console.error('buildCategoryHierarchy: Input is not an array');
    return [];
  }

  const categoryMap = {};
  const roots = [];

  categories.forEach((cat) => {
    if (cat.id !== undefined && cat.id !== null) {
      categoryMap[cat.id] = { ...cat, children: [] };
    } else {
      console.warn("Category found without an 'id' property:", cat);
    }
  });

  categories.forEach((cat) => {
    if (cat.id === undefined || cat.id === null) return;

    const node = categoryMap[cat.id];
    if (!node) return;

    if (cat.parentId !== undefined && cat.parentId !== null) {
      const parent = categoryMap[cat.parentId];
      if (parent) {
        parent.children.push(node);
      } else {
        console.warn(
          `Parent category with ID ${cat.parentId} not found for category ${cat.id}. Treating as root.`
        );
        roots.push(node);
      }
    } else {
      roots.push(node);
    }
  });

  return roots;
};

export const getHierarchicalCategoriesWithProducts = async (
  includeProducts = false
) => {
  try {
    // 5. categoryIdToNameMap-i əvvəlcədən yükləyin ki, fetchProductsByCategory işləyə bilsin
    if (!cachedCategoryIdToNameMap) {
      cachedCategoryIdToNameMap = await loadCategoryIdToNameMap();
    }

    const categories = await getAllCategories();
    const hierarchy = buildCategoryHierarchy(categories);

    if (includeProducts) {
      const attachProducts = async (categoryNode) => {
        if (!categoryNode.children || categoryNode.children.length === 0) {
          try {
            console.log(
              `Attaching products to leaf category: ${categoryNode.id} (${categoryNode.title || categoryNode.category})`
            );
            categoryNode.products = await fetchProductsByCategory(
              categoryNode.id
            );
            console.log(
              `Attached ${categoryNode.products?.length || 0} products to category ${categoryNode.id}`
            );
          } catch (err) {
            console.error(
              `Failed to fetch products for leaf category ${categoryNode.id}:`,
              err
            );
            categoryNode.products = [];
          }
        } else {
          await Promise.all(categoryNode.children.map(attachProducts));
        }
      };
      await Promise.all(hierarchy.map(attachProducts));
    }

    console.log(
      'Final hierarchical structure with products:',
      JSON.parse(JSON.stringify(hierarchy))
    );
    return hierarchy;
  } catch (error) {
    console.error('Error building hierarchical categories:', error);
    throw error;
  }
};

export const flattenCategories = (categories) => {
  let flatList = [];
  const flatten = (cats) => {
    cats.forEach((cat) => {
      flatList.push(cat);
      if (cat.children && cat.children.length > 0) {
        flatten(cat.children);
      }
    });
  };
  flatten(categories);
  return flatList;
};

// 6. categoryIdToNameMap-i təkrar yükləmək üçün funksiya (əgər lazım olsa)
export const reloadCategoryIdToNameMap = async () => {
  cachedCategoryIdToNameMap = await loadCategoryIdToNameMap();
  return cachedCategoryIdToNameMap;
};
