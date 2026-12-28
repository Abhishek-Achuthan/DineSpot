import { DataTypes, Model } from 'sequelize';
import type {
    InferAttributes,
    InferCreationAttributes,
    CreationOptional,
    CreationAttributes,
    NonAttribute,
} from 'sequelize';
import { sequelize } from '../../config/database.js';
import type AddressModel from './AddressModel.js';
import type RestaurantContactModel from './RestaurantContactModel.js';

class RestaurantModel extends Model<
    InferAttributes<RestaurantModel>,
    InferCreationAttributes<RestaurantModel>
> {
    declare id: CreationOptional<number>;
    declare restaurant_name: string;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;

    declare address?: NonAttribute<AddressModel | null>;
    declare contacts?: NonAttribute<RestaurantContactModel[]>;
}

RestaurantModel.init(
    {
        id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
        restaurant_name: { type: DataTypes.STRING, allowNull: false },
        createdAt: { type: DataTypes.DATE, field: 'created_at' },
        updatedAt: { type: DataTypes.DATE, field: 'updated_at' },
    },
    {
        tableName: 'restaurants',
        sequelize,
        timestamps: true,
        underscored: true,
    }
);

export type RestaurantCreationAttributes = CreationAttributes<RestaurantModel>;
export default RestaurantModel;
