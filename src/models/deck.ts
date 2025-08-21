
import { DataTypes, Model } from "sequelize";
import { db } from "../db";

class Deck extends Model {}

Deck.init(
  {
    id: {
      type: DataTypes.CHAR(11),
      allowNull: false,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    }
  },
  {
    sequelize: db,
    modelName: "Deck",
    tableName: "decks",
    timestamps: false,
  }
);

export default Deck;
