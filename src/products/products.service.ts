import { Injectable, NotFoundException } from '@nestjs/common';
import { Product } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
    private products: Product[] = [
        {
            id: 1,
            name: "Floral Summer Dress",
            price: 89.99,
            salePrice: 69.99,
            onSale: true,
            description: "Beautiful floral print dress perfect for summer",
            image: "/floral-summer-dress.png",
            category: "Womens Clothing",
            size: ["XS", "S", "M", "L", "XL"],
            color: ["Pink", "Blue", "Yellow"],
            material: "Cotton",
            length: "Knee Length",
            sleeveLength: "Short Sleeve",
            details: ["Zipper", "Pocket"],
            style: "Casual"
        },
        {
            id: 2,
            name: "Elegant Black Evening Gown",
            price: 199.99,
            description: "Sophisticated evening gown for special occasions",
            image: "/black-evening-gown.jpg",
            category: "Womens Clothing",
            size: ["XS", "S", "M", "L", "XL"],
            color: ["Black"],
            material: "Silk",
            length: "Long",
            sleeveLength: "Sleeveless",
            details: ["Zipper"],
            style: "Elegant"
        },
        {
            id: 3,
            name: "Casual White T-Shirt",
            price: 24.99,
            description: "Comfortable everyday white tee",
            image: "/white-tshirt-women.jpg",
            category: "Womens Clothing",
            size: ["XS", "S", "M", "L", "XL"],
            color: ["White"],
            material: "Cotton",
            length: "Regular",
            sleeveLength: "Short Sleeve",
            details: [],
            style: "Casual"
        },
        {
            id: 4,
            name: "Denim Jacket",
            price: 79.99,
            description: "Classic denim jacket for layering",
            image: "/denim-jacket-women.png",
            category: "Womens Clothing",
            size: ["XS", "S", "M", "L", "XL"],
            color: ["Blue", "Black"],
            material: "Denim",
            length: "Regular",
            sleeveLength: "Long Sleeve",
            details: ["Button", "Pocket"],
            style: "Casual"
        },
        {
            id: 5,
            name: "Cute Pink Sweater",
            price: 59.99,
            salePrice: 44.99,
            onSale: true,
            description: "Soft and cozy pink sweater",
            image: "/pink-sweater-women.jpg",
            category: "Womens Clothing",
            size: ["XS", "S", "M", "L", "XL"],
            color: ["Pink"],
            material: "Wool",
            length: "Regular",
            sleeveLength: "Long Sleeve",
            details: [],
            style: "Cute"
        },
        {
            id: 6,
            name: "Classic Navy Suit",
            price: 299.99,
            description: "Professional suit for business occasions",
            image: "/navy-suit-men.jpg",
            category: "Male Clothing",
            size: ["S", "M", "L", "XL", "XXL"],
            color: ["Navy"],
            material: "Wool",
            length: "Regular",
            sleeveLength: "Long Sleeve",
            details: ["Button", "Pocket"],
            style: "Elegant"
        },
        {
            id: 7,
            name: "Casual Polo Shirt",
            price: 39.99,
            description: "Comfortable polo for everyday wear",
            image: "/polo-shirt-men.jpg",
            category: "Male Clothing",
            size: ["S", "M", "L", "XL", "XXL"],
            color: ["White", "Black", "Navy"],
            material: "Cotton",
            length: "Regular",
            sleeveLength: "Short Sleeve",
            details: ["Button"],
            style: "Casual"
        },
        {
            id: 8,
            name: "Slim Fit Jeans",
            price: 69.99,
            description: "Modern slim fit denim jeans",
            image: "/slim-jeans-men.jpg",
            category: "Male Clothing",
            size: ["28", "30", "32", "34", "36"],
            color: ["Blue", "Black"],
            material: "Denim",
            length: "Long",
            sleeveLength: "N/A",
            details: ["Zipper", "Pocket", "Button"],
            style: "Casual"
        },
        {
            id: 9,
            name: "Hooded Sweatshirt",
            price: 54.99,
            salePrice: 39.99,
            onSale: true,
            description: "Comfortable hoodie for casual wear",
            image: "/hoodie-men.jpg",
            category: "Male Clothing",
            size: ["S", "M", "L", "XL", "XXL"],
            color: ["Gray", "Black", "Navy"],
            material: "Cotton",
            length: "Regular",
            sleeveLength: "Long Sleeve",
            details: ["Pocket"],
            style: "Casual"
        },
        {
            id: 10,
            name: "Formal White Dress Shirt",
            price: 59.99,
            description: "Crisp white shirt for formal occasions",
            image: "/white-dress-shirt-men.jpg",
            category: "Male Clothing",
            size: ["S", "M", "L", "XL", "XXL"],
            color: ["White"],
            material: "Cotton",
            length: "Regular",
            sleeveLength: "Long Sleeve",
            details: ["Button"],
            style: "Elegant"
        },
        {
            id: 11,
            name: "Black High Heels",
            price: 89.99,
            description: "Classic black heels for elegant occasions",
            image: "/black-high-heels.jpg",
            category: "Female Shoewear",
            size: ["5", "6", "7", "8", "9", "10"],
            color: ["Black"],
            material: "Leather",
            style: "Elegant"
        },
        {
            id: 12,
            name: "White Sneakers",
            price: 79.99,
            salePrice: 59.99,
            onSale: true,
            description: "Comfortable white sneakers for everyday wear",
            image: "/white-sneakers-women.jpg",
            category: "Female Shoewear",
            size: ["5", "6", "7", "8", "9", "10"],
            color: ["White"],
            material: "Canvas",
            style: "Casual"
        },
        {
            id: 13,
            name: "Summer Sandals",
            price: 44.99,
            description: "Comfortable sandals for warm weather",
            image: "/summer-sandals-women.jpg",
            category: "Female Shoewear",
            size: ["5", "6", "7", "8", "9", "10"],
            color: ["Brown", "Beige"],
            material: "Leather",
            style: "Casual"
        },
        {
            id: 14,
            name: "Leather Oxford Shoes",
            price: 129.99,
            description: "Classic leather shoes for formal wear",
            image: "/oxford-shoes-men.jpg",
            category: "Male Shoewear",
            size: ["7", "8", "9", "10", "11", "12"],
            color: ["Black", "Brown"],
            material: "Leather",
            style: "Elegant"
        },
        {
            id: 15,
            name: "Running Shoes",
            price: 99.99,
            description: "High-performance running shoes",
            image: "/running-shoes-men.jpg",
            category: "Male Shoewear",
            size: ["7", "8", "9", "10", "11", "12"],
            color: ["Black", "Blue", "Gray"],
            material: "Mesh",
            style: "Casual"
        },
        {
            id: 16,
            name: "Casual Loafers",
            price: 79.99,
            salePrice: 64.99,
            onSale: true,
            description: "Comfortable slip-on loafers",
            image: "/loafers-men.jpg",
            category: "Male Shoewear",
            size: ["7", "8", "9", "10", "11", "12"],
            color: ["Brown", "Black"],
            material: "Leather",
            style: "Casual"
        },
        {
            id: 17,
            name: "Kids Graphic T-Shirt",
            price: 19.99,
            description: "Fun graphic tee for kids",
            image: "/kids-tshirt.png",
            category: "Children Clothing",
            size: ["4", "6", "8", "10", "12"],
            color: ["Blue", "Red", "Green"],
            material: "Cotton",
            length: "Regular",
            sleeveLength: "Short Sleeve",
            details: [],
            style: "Casual"
        },
        {
            id: 18,
            name: "Children's Denim Overalls",
            price: 39.99,
            description: "Durable denim overalls for active kids",
            image: "/kids-overalls.jpg",
            category: "Children Clothing",
            size: ["4", "6", "8", "10", "12"],
            color: ["Blue"],
            material: "Denim",
            length: "Long",
            sleeveLength: "N/A",
            details: ["Button", "Pocket"],
            style: "Casual"
        },
        {
            id: 19,
            name: "Kids Winter Jacket",
            price: 59.99,
            salePrice: 44.99,
            onSale: true,
            description: "Warm winter jacket for children",
            image: "/placeholder.svg?height=400&width=400",
            category: "Children Clothing",
            size: ["4", "6", "8", "10", "12"],
            color: ["Red", "Navy", "Pink"],
            material: "Polyester",
            length: "Regular",
            sleeveLength: "Long Sleeve",
            details: ["Zipper", "Pocket"],
            style: "Casual"
        },
        {
            id: 20,
            name: "Plus Size Maxi Dress",
            price: 79.99,
            description: "Comfortable and elegant maxi dress",
            image: "/placeholder.svg?height=400&width=400",
            category: "Plus Size Clothing",
            size: ["1X", "2X", "3X", "4X"],
            color: ["Black", "Navy", "Burgundy"],
            material: "Jersey",
            length: "Long",
            sleeveLength: "Short Sleeve",
            details: ["Pocket"],
            style: "Elegant"
        },
        {
            id: 21,
            name: "Plus Size Jeans",
            price: 69.99,
            description: "Comfortable stretch jeans",
            image: "/placeholder.svg?height=400&width=400",
            category: "Plus Size Clothing",
            size: ["1X", "2X", "3X", "4X"],
            color: ["Blue", "Black"],
            material: "Denim",
            length: "Long",
            sleeveLength: "N/A",
            details: ["Zipper", "Pocket", "Button"],
            style: "Casual"
        },
        {
            id: 22,
            name: "Plus Size Tunic Top",
            price: 44.99,
            salePrice: 34.99,
            onSale: true,
            description: "Flowing tunic top for comfort",
            image: "/placeholder.svg?height=400&width=400",
            category: "Plus Size Clothing",
            size: ["1X", "2X", "3X", "4X"],
            color: ["White", "Navy", "Coral"],
            material: "Rayon",
            length: "Regular",
            sleeveLength: "3/4 Sleeve",
            details: [],
            style: "Casual"
        }
    ];

    private nextId = 23;

    findAll(filters: any): Product[] {
        let results = [...this.products];

        // Search term filter
        if (filters.search) {
            const term = filters.search.toLowerCase();
            results = results.filter(p =>
                p.name.toLowerCase().includes(term) ||
                p.description.toLowerCase().includes(term)
            );
        }

        // Category filter
        if (filters.category) {
            results = results.filter(p => p.category === filters.category);
        }

        // Size filter
        if (filters.size) {
            results = results.filter(p => p.size?.includes(filters.size));
        }

        // Color filter
        if (filters.color) {
            results = results.filter(p => p.color?.includes(filters.color));
        }

        // Material filter
        if (filters.material) {
            results = results.filter(p => p.material === filters.material);
        }

        // Length filter
        if (filters.length) {
            results = results.filter(p => p.length === filters.length);
        }

        // Sleeve length filter
        if (filters.sleeveLength) {
            results = results.filter(p => p.sleeveLength === filters.sleeveLength);
        }

        // Details filter
        if (filters.details) {
            results = results.filter(p => p.details?.includes(filters.details));
        }

        // Style filter
        if (filters.style) {
            results = results.filter(p => p.style === filters.style);
        }

        // On sale filter
        if (filters.onSale === 'true') {
            results = results.filter(p => p.onSale === true);
        }

        return results;
    }

    findOne(id: number): Product {
        const product = this.products.find(p => p.id === id);
        if (!product) {
            throw new NotFoundException(`Product with ID ${id} not found`);
        }
        return product;
    }

    create(createProductDto: CreateProductDto): { success: boolean; product: Product } {
        const newProduct: Product = {
            id: this.nextId++,
            ...createProductDto,
        };
        this.products.push(newProduct);
        return { success: true, product: newProduct };
    }

    update(id: number, updateProductDto: UpdateProductDto): { success: boolean; product: Product } {
        const productIndex = this.products.findIndex(p => p.id === id);
        if (productIndex === -1) {
            throw new NotFoundException(`Product with ID ${id} not found`);
        }

        this.products[productIndex] = {
            ...this.products[productIndex],
            ...updateProductDto,
        };

        return { success: true, product: this.products[productIndex] };
    }

    remove(id: number): { success: boolean } {
        const productIndex = this.products.findIndex(p => p.id === id);
        if (productIndex === -1) {
            throw new NotFoundException(`Product with ID ${id} not found`);
        }

        this.products.splice(productIndex, 1);
        return { success: true };
    }
}