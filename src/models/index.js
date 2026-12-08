const sequelize = require("../config/database");
const Account = require("./Account.model");
const Hewan = require("./Hewan.model");

Account.hasMany(Hewan, { foreignKey: "accountId", onDelete: "CASCADE" });
Hewan.belongsTo(Account, { foreignKey: "accountId" });

module.exports = {
  sequelize,
  Account,
  Hewan,
};
