using Dalbodre.Models;

namespace Dalbodre.Data;

public static class ProductData
{
    public static IReadOnlyList<Product> Items { get; } = Array.AsReadOnly(new Product[]
    {
        new("Bread", "빵", "images/bread.jpg", "다양한 빵"),
        new("Cake", "케이크", "images/cake.jpg", "생일과 기념일을 위한 케이크"),
        new("Dessert", "디저트", "images/dessert.jpg", "차와 함께 즐기는 디저트")
    });
}
