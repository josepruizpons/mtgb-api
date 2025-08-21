
import { DataTypes, Model } from "sequelize";
import { db } from "../db";

class DeckXCard extends Model {}

DeckXCard.init(
  {
    id: {
      type: DataTypes.NUMBER,
      autoIncrement: true,
      primaryKey: true,
    },
    id_deck: {
      type: DataTypes.CHAR(11),
      allowNull: false,
      references: {
        model: 'Deck',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    id_card_scryfall: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
  },
  {
    sequelize: db,
    modelName: "DeckXCard",
    tableName: "deck_x_card",
    timestamps: true,
  }
);

export default DeckXCard;
