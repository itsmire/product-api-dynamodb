const dynamoDB = require("../config/dynamodb");
const { v4: uuidv4 } = require("uuid");
const { TABLE_NAME } = require("../models/productModel");

exports.createProduct = async (req, res) => {
  const { name, price, url_image } = req.body;

  const product = {
    id: uuidv4(),
    name,
    price,
    url_image,
  };

  await dynamoDB.put({
    TableName: TABLE_NAME,
    Item: product,
  }).promise();

  res.json(product);
};

exports.getProducts = async (req, res) => {
  const data = await dynamoDB.scan({
    TableName: TABLE_NAME,
  }).promise();

  res.json(data.Items);
};

exports.updateProduct = async (req, res) => {
  const { id } = req.params;
  const { name, price, url_image } = req.body;

  await dynamoDB.update({
    TableName: TABLE_NAME,
    Key: { id },
    UpdateExpression:
      "set #name=:n, price=:p, url_image=:u",
    ExpressionAttributeNames: {
      "#name": "name",
    },
    ExpressionAttributeValues: {
      ":n": name,
      ":p": price,
      ":u": url_image,
    },
  }).promise();

  res.json({ message: "Updated" });
};

exports.deleteProduct = async (req, res) => {
  const { id } = req.params;

  await dynamoDB.delete({
    TableName: TABLE_NAME,
    Key: { id },
  }).promise();

  res.json({ message: "Deleted" });
};
