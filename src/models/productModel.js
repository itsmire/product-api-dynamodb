const dynamoDB = require("../config/dynamodb");
const TABLE_NAME = "Products";

module.exports = {
  createTable: async () => {
    const AWS = require("aws-sdk");
    const db = new AWS.DynamoDB({
      endpoint: process.env.DYNAMODB_ENDPOINT,
      region: process.env.AWS_REGION,
    });

    const params = {
      TableName: TABLE_NAME,
      KeySchema: [{ AttributeName: "id", KeyType: "HASH" }],
      AttributeDefinitions: [{ AttributeName: "id", AttributeType: "S" }],
      ProvisionedThroughput: {
        ReadCapacityUnits: 5,
        WriteCapacityUnits: 5,
      },
    };

    try {
      await db.createTable(params).promise();
      console.log("✅ Table Products created");
    } catch (err) {
      console.log("⚠️ Table exists or error:", err.message);
    }
  },

  TABLE_NAME,
};
