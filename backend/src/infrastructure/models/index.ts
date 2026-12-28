import RestaurantModel from './RestaurantModel.js';
import AddressModel from './AddressModel.js';
import RestaurantContactModel from './RestaurantContactModel.js';

RestaurantModel.hasOne(AddressModel, {
    foreignKey: 'restaurant_id',
    as: 'address',
    onDelete: 'CASCADE',
});

AddressModel.belongsTo(RestaurantModel, {
    foreignKey: 'restaurant_id',
    as: 'restaurant',
});

RestaurantModel.hasMany(RestaurantContactModel, {
    foreignKey: 'restaurant_id',
    as: 'contacts',
    onDelete: 'CASCADE',
});

RestaurantContactModel.belongsTo(RestaurantModel, {
    foreignKey: 'restaurant_id',
    as: 'restaurant',
});

export { RestaurantModel, AddressModel, RestaurantContactModel };
