export const create = (request, response) => {
    response.send({ message: "create handler" });
};

export const findAll = (request, response) => {
    response.send({ message: "findAll handler" });
};

export const findOne = (request, response) => {
    response.send({ message: "findOne handler" });
};

export const update = (request, response) => {
    response.send({ message: "update handler" });
};

export const deleteOne = (request, response) => {
    response.send({ message: "delete handler" });
};

export const deleteAll = (request, response) => {
    response.send({ message: "deleteAll handler" });
};

export const findAllFavorite = (request, response) => {
    response.send({ message: "findAllFavorite handler" });
};
