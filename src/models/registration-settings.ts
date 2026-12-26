import { AutoIncrement, BelongsTo, Column, DataType, Default, ForeignKey, Model, PrimaryKey, Table } from "sequelize-typescript";
import Role from "./role.model";

@Table({
    tableName: 'registration_settings',
    timestamps: false
})
export default class RegistrationSettings extends Model {
    @PrimaryKey
    @AutoIncrement
    @Column({
        type: DataType.INTEGER
    })
    declare id_registration_setting: number

    @ForeignKey(() => Role)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
        unique: true
    })
    declare id_role: number

    @BelongsTo(() => Role)
    declare role: Role;

    @Default(true)
    @Column({
        type: DataType.BOOLEAN,
        allowNull: false
    })
    declare is_enabled: boolean
}
