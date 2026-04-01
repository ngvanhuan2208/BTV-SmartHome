const { gql } = require("graphql-tag");
const Product = require("../modules/products/product.model");

const typeDefs = gql`
  type Product {
    id: ID!
    name: String!
    description: String
    price: Float!
    stock: Int!
    category: String
  }

  type Query {
    products(q: String): [Product!]!
  }
`;

const resolvers = {
  Query: {
    products: async (_, args) =>
      Product.find({ name: { $regex: args.q || "", $options: "i" } }).limit(100),
  },
};

module.exports = { typeDefs, resolvers };
