
import { Sequelize } from "sequelize";

export const db = new Sequelize("mtgb", "root", "password", {
  host: "localhost",
  dialect: "mysql",
  logging: true,
});
