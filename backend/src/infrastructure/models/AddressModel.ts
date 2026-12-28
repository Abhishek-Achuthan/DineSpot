import { DataTypes, Model } from 'sequelize';
import type {
    InferAttributes,
    InferCreationAttributes,
    CreationOptional,
    CreationAttributes,
    ForeignKey,
} from 'sequelize';
import { sequelize } from '../../config/database.js';
import type RestaurantModel from './RestaurantModel.js';

class AddressModel extends Model<
    InferAttributes<AddressModel>,
    InferCreationAttributes<AddressModel>
> {
    declare id: CreationOptional<number>;
    declare restaurant_id: ForeignKey<RestaurantModel['id']>;
    declare street: string;
    declare city: string;
    declare state: string;
    declare postal_code: string;
    declare country: string;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
}

AddressModel.init(
    {
        id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
        restaurant_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            unique: true,
            references: { model: 'restaurants', key: 'id' },
            onDelete: 'CASCADE',
        },
        street: { type: DataTypes.STRING, allowNull: false },
        city: { type: DataTypes.STRING, allowNull: false },
        state: { type: DataTypes.STRING, allowNull: false },
        postal_code: { type: DataTypes.STRING(20), allowNull: false },
        country: { type: DataTypes.STRING(100), allowNull: false },
        createdAt: { type: DataTypes.DATE, field: 'created_at' },
        updatedAt: { type: DataTypes.DATE, field: 'updated_at' },
    },
    {
        tableName: 'addresses',
        sequelize,
        timestamps: true,
        underscored: true,
    }
);

export type AddressCreationAttributes = CreationAttributes<AddressModel>;
export default AddressModel;
