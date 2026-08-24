import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  stock: number;
};

const defaultProducts: Product[] = [
  {
    id: "chakli",
    name: "Bhajani Chakli",
    description:
      "Traditional crispy homemade chakli made with authentic bhajani.",
    price: 180,
    image: "/products/chakli.jpg",
    stock: 50,
  },
  {
    id: "ladoo",
    name: "Special Ladoo",
    description:
      "Fresh homemade ladoo prepared with traditional ingredients.",
    price: 250,
    image: "/products/ladoo.jpg",
    stock: 50,
  },
  {
    id: "faral",
    name: "Diwali Faral",
    description:
      "A delicious collection of traditional homemade festive snacks.",
    price: 500,
    image: "/products/faral.jpg",
    stock: 50,
  },
];

function getProducts(): Product[] {
  try {
    const dataFile = path.join(
      process.cwd(),
      "product-data",
      "products.json"
    );

    if (!fs.existsSync(dataFile)) {
      console.warn(
        "products.json not found. Using default products."
      );

      return defaultProducts;
    }

    const file = fs.readFileSync(dataFile, "utf8");

    const products = JSON.parse(file);

    if (!Array.isArray(products)) {
      console.warn(
        "products.json does not contain an array. Using default products."
      );

      return defaultProducts;
    }

    return products;
  } catch (error) {
    console.error("Products read error:", error);

    return defaultProducts;
  }
}

/* GET PRODUCTS */

export async function GET() {
  try {
    const products = getProducts();

    return NextResponse.json(
      {
        success: true,
        products,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("GET products error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to load products.",
        products: defaultProducts,
      },
      {
        status: 200,
      }
    );
  }
}

/*
 * POST and DELETE are kept for local/admin use.
 *
 * Important:
 * Vercel's filesystem is not a permanent database.
 * Products added/deleted through these endpoints
 * should eventually be moved to a real database.
 */

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      name,
      description,
      price,
      image,
      stock,
    } = body;

    if (!name || price === undefined) {
      return NextResponse.json(
        {
          success: false,
          error: "Product name and price are required.",
        },
        {
          status: 400,
        }
      );
    }

    const dataDir = path.join(
      process.cwd(),
      "product-data"
    );

    const dataFile = path.join(
      dataDir,
      "products.json"
    );

    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, {
        recursive: true,
      });
    }

    const products = getProducts();

    const newProduct: Product = {
      id: `product-${Date.now()}`,
      name: String(name),
      description: String(description || ""),
      price: Number(price),
      image: String(image || ""),
      stock: Number(stock || 0),
    };

    products.push(newProduct);

    fs.writeFileSync(
      dataFile,
      JSON.stringify(products, null, 2),
      "utf8"
    );

    return NextResponse.json(
      {
        success: true,
        product: newProduct,
        products,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error("POST product error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to create product.",
      },
      {
        status: 500,
      }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const body = await request.json();

    const id = body.id;

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          error: "Product ID is required.",
        },
        {
          status: 400,
        }
      );
    }

    const dataFile = path.join(
      process.cwd(),
      "product-data",
      "products.json"
    );

    const products = getProducts();

    const productExists = products.some(
      (product) => product.id === id
    );

    if (!productExists) {
      return NextResponse.json(
        {
          success: false,
          error: "Product not found.",
        },
        {
          status: 404,
        }
      );
    }

    const updatedProducts = products.filter(
      (product) => product.id !== id
    );

    if (fs.existsSync(dataFile)) {
      fs.writeFileSync(
        dataFile,
        JSON.stringify(
          updatedProducts,
          null,
          2
        ),
        "utf8"
      );
    }

    return NextResponse.json({
      success: true,
      products: updatedProducts,
    });
  } catch (error) {
    console.error("DELETE product error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to delete product.",
      },
      {
        status: 500,
      }
    );
  }
}