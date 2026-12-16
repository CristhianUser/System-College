using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace backend_colegio.Migrations
{
    /// <inheritdoc />
    public partial class nuevaColumnaAnio : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "nombreAño",
                table: "Anio",
                type: "longtext",
                nullable: false)
                .Annotation("MySql:CharSet", "utf8mb4");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "nombreAño",
                table: "Anio");
        }
    }
}
