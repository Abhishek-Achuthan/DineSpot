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

export type ContactType = 'phone' | 'email';

class RestaurantContactModel extends Model<
    InferAttributes<RestaurantContactModel>,
    InferCreationAttributes<RestaurantContactModel>
> {
    declare id: CreationOptional<number>;
    declare restaurant_id: ForeignKey<RestaurantModel['id']>;
    declare contact_type: ContactType;
    declare contact_value: string;
    declare is_primary: CreationOptional<boolean>;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
}

RestaurantContactModel.init(
    {
        id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
        restaurant_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: { model: 'restaurants', key: 'id' },
            onDelete: 'CASCADE',
        },
        contact_type: {
            type: DataTypes.STRING(20),
            allowNull: false,
            validate: {
                isIn: [['phone', 'email']],
            },
        },
        contact_value: { type: DataTypes.STRING, allowNull: false },
        is_primary: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
        createdAt: { type: DataTypes.DATE, field: 'created_at' },
        updatedAt: { type: DataTypes.DATE, field: 'updated_at' },
    },
    {
        tableName: 'restaurant_contacts',
        sequelize,
        timestamps: true,
        underscored: true,
        indexes: [
            {
                unique: true,
                fields: ['restaurant_id', 'contact_type', 'contact_value'],
            },
        ],
    }
);

export type RestaurantContactCreationAttributes = CreationAttributes<RestaurantContactModel>;
export default RestaurantContactModel;
