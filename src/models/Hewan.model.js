const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Hewan = sequelize.define(
  "Hewan",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    id_tag: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    jenis_ternak: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    ras: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    tanggal_lahir: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    berat: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    status_kesehatan: {
      type: DataTypes.STRING(50),
      allowNull: false,
      defaultValue: "Sehat",
    },
    harga_jual: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    tanggal_keluar: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    keterangan_kejadian: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    catatan: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    accountId: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
  },
  {
    tableName: "hewans",
    timestamps: true,
  }
);

module.exports = Hewan;
