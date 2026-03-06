
const API_BASE_URL = "https://springajax.herokuapp.com/api/medicaments";

export const fetchInventory = async (categoryUrl) => {
  try {
    const url = categoryUrl || API_BASE_URL;
    const response = await fetch(url);
    const data = await response.json();
    return data._embedded ? data._embedded.medicaments : [];
  } catch (error) {
    console.error("Error fetching inventory:", error);
    return [];
  }
};

export const createItem = async (itemData) => {
  try {
    const response = await fetch(API_BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...itemData,
        prixUnitaire: 10.0,
        fournisseur: 1,
        unitesCommandees: 0,
        niveauDeReappro: 10,
        indisponible: false,
      }),
    });
    return await response.json();
  } catch (error) {
    console.error("Error creating item:", error);
    throw error;
  }
};

export const updateItem = async (item) => {
  try {
    // Spring Data REST uses the 'self' link for updates
    const url = item._links.self.href;
    const response = await fetch(url, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item),
    });
    return await response.json();
  } catch (error) {
    console.error("Error updating item:", error);
    throw error;
  }
};

export const deleteItem = async (item) => {
    try {
        const url = item._links.self.href;
        await fetch(url, { method: "DELETE" });
        return true;
    } catch (error) {
        console.error("Error deleting item:", error);
        return false;
    }
}
