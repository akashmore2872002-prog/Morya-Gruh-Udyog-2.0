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

const dataDir = path.join(process.cwd(), "product-data");
const dataFile = path.join(dataDir, "products.json");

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

function ensureDataFile() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, {
      recursive: true,
    });
  }

  if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(
      dataFile,
      JSON.stringify(defaultProducts, null, 2),
      "utf8"
    );
  }
}

function getProducts(): Product[] {
  ensureDataFile();

  try {
    const file = fs.readFileSync(dataFile, "utf8");

    const products = JSON.parse(file);

    if (!Array.isArray(products)) {
      return defaultProducts;
    }

    return products;
  } catch (error) {
    console.error("Products read error:", error);

    return defaultProducts;
  }
}

function saveProducts(products: Product[]) {
  ensureDataFile();

  fs.writeFileSync(
    dataFile,
    JSON.stringify(products, null, 2),
    "utf8"
  );
}


/* GET PRODUCTS */

export async function GET() {
  try {
    const products = getProducts();

    return NextResponse.json({
      success: true,
      products,
    });
  } catch (error) {
    console.error("GET products error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to load products.",
      },
      {
        status: 500,
      }
    );
  }
}


/* ADD PRODUCT */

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
          error: "Product name and price are required.",
        },
        {
          status: 400,
        }
      );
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

    saveProducts(products);

    return NextResponse.json(
      {
        success: true,
        product: newProduct,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error("POST product error:", error);

    return NextResponse.json(
      {
        error: "Unable to create product.",
      },
      {
        status: 500,
      }
    );
  }
}


/* DELETE PRODUCT */

export async function DELETE(request: Request) {
  try {
    const body = await request.json();

    const id = body.id;

    if (!id) {
      return NextResponse.json(
        {
          error: "Product ID is required.",
        },
        {
          status: 400,
        }
      );
    }

    const products = getProducts();

    const productExists = products.some(
      (product) => product.id === id
    );

    if (!productExists) {
      return NextResponse.json(
        {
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

    saveProducts(updatedProducts);

    return NextResponse.json({
      success: true,
      products: updatedProducts,
    });
  } catch (error) {
    console.error("DELETE product error:", error);

    return NextResponse.json(
      {
        error: "Unable to delete product.",
      },
      {
        status: 500,
      }
    );
  }
}