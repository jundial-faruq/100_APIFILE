module.exports = (sequelize, DataTypes) => {
    const Penulis = sequelize.define("Penulis", {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nama: {
            type: DataTypes.STRING,
            allowNull: false
            unique: true
        },
        deskripsi: {
            type: DataTypes.TEXT,
            allowNull: false
        }
    }, {
        tableName: "genres",
        timestamps: true,
    });

    