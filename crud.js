// crud.js
let dados = [];

// CREATE
function create(item) {
    dados.push(item);
    return item;
}

// READ
function read(id = null) {
    if (id === null) return dados;
    return dados.find(d => d.id === id) || null;
}

// UPDATE
function update(id, novoItem) {
    const index = dados.findIndex(d => d.id === id);
    if (index !== -1) {
        dados[index] = { ...dados[index], ...novoItem };
        return dados[index];
    }
    return null;
}

// DELETE
function remove(id) {
    const index = dados.findIndex(d => d.id === id);
    if (index !== -1) {
        return dados.splice(index, 1)[0];
    }
    return null;
}

