import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const runtime = "nodejs";

type Category =
  | "Chakli"
  | "Ladoo"
  | "Faral"
  | "Snacks";

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  weight: string;
  image: string;
  stock: number;
  category: Category;
};

const defaultProducts: Product[] = [
  {
    id: "chakli",
    name: "Bhajani Chakli",
    description:
      "Traditional crispy homemade chakli made with authentic bhajani.",
    price: 450,
    weight: "1 kg",
    image: "/products/chakli.jpg",
    stock: 50,
    category: "Chakli",
  },

  {
    id: "karanji",
    name: "Karanji",
    description:
      "Traditional homemade Maharashtrian karanji.",
    price: 400,
    weight: "1 kg",
    image: "/products/karanji.jpg",
    stock: 50,
    category: "Faral",
  },

  {
    id: "sajuri",
    name: "Sajuri",
    description:
      "Traditional homemade Maharashtrian sweet.",
    price: 500,
    weight: "1 kg",
    image: "/products/sajuri.jpg",
    stock: 50,
    category: "Faral",
  },

  {
    id: "besan-ladoo",
    name: "Besan Ladoo",
    description:
      "Delicious traditional besan ladoo prepared with quality ingredients.",
    price: 650,
    weight: "1 kg",
    image: "/products/besan-ladoo.jpg",
    stock: 50,
    category: "Ladoo",
  },

  {
    id: "rava-ladoo",
    name: "Rava Ladoo",
    description:
      "Traditional homemade rava ladoo.",
    price: 550,
    weight: "1 kg",
    image: "/products/rava-ladoo.jpg",
    stock: 50,
    category: "Ladoo",
  },

  {
    id: "motichoor-ladoo",
    name: "Motichoor Ladoo",
    description:
      "Soft and delicious traditional motichoor ladoo.",
    price: 550,
    weight: "1 kg",
    image: "/products/motichoor-ladoo.jpg",
    stock: 50,
    category: "Ladoo",
  },

  {
    id: "sweet-shankarpali",
    name: "Sweet Shankarpali",
    description:
      "Crispy and delicious traditional sweet shankarpali.",
    price: 400,
    weight: "1 kg",
    image: "/products/sweet-shankarpali.jpg",
    stock: 50,
    category: "Faral",
  },

  {
    id: "tikhat-shankarpali",
    name: "Tikhat Shankarpali",
    description:
      "Crispy spicy Maharashtrian-style shankarpali.",
    price: 400,
    weight: "1 kg",
    image: "/products/tikhat-shankarpali.jpg",
    stock: 50,
    category: "Faral",
  },

  {
    id: "dink-ladoo",
    name: "Dink Ladoo",
    description:
      "Traditional nutritious dink ladoo.",
    price: 850,
    weight: "1 kg",
    image: "/products/dink-ladoo.jpg",
    stock: 50,
    category: "Ladoo",
  },

  {
    id: "khajur-dry-fruit-ladoo",
    name: "Khajur Dry Fruit Ladoo",
    description:
      "Premium dates and dry fruit ladoo.",
    price: 1250,
    weight: "1 kg",
    image: "/products/khajur-dry-fruit-ladoo.jpg",
    stock: 50,
    category: "Ladoo",
  },

  {
    id: "shengdana-ladoo",
    name: "Shengdana Ladoo (Peanut)",
    description:
      "Traditional homemade peanut ladoo.",
    price: 500,
    weight: "1 kg",
    image: "/products/shengdana-ladoo.jpg",
    stock: 50,
    category: "Ladoo",
  },

  {
    id: "nachni-ladoo",
    name: "Nachni Ladoo",
    description:
      "Healthy and traditional nachni ladoo.",
    price: 700,
    weight: "1 kg",
    image: "/products/nachni-ladoo.jpg",
    stock: 50,
    category: "Ladoo",
  },

  {
    id: "yellow-moong-dal-ladoo",
    name: "Yellow Moong Dal Ladoo",
    description:
      "Traditional homemade yellow moong dal ladoo.",
    price: 650,
    weight: "1 kg",
    image: "/products/yellow-moong-dal-ladoo.jpg",
    stock: 50,
    category: "Ladoo",
  },

  {
    id: "green-moong-dal-ladoo",
    name: "Green Moong Dal Ladoo",
    description:
      "Traditional homemade green moong dal ladoo.",
    price: 650,
    weight: "1 kg",
    image: "/products/green-moong-dal-ladoo.jpg",
    stock: 50,
    category: "Ladoo",
  },

  {
    id: "methi-dink-ladoo",
    name: "Methi Dink Ladoo",
    description:
      "Traditional methi and dink ladoo.",
    price: 950,
    weight: "1 kg",
    image: "/products/methi-dink-ladoo.jpg",
    stock: 50,
    category: "Ladoo",
  },

  {
    id: "aliv-ladoo",
    name: "Aliv Ladoo",
    description:
      "Traditional nutritious aliv ladoo.",
    price: 550,
    weight: "1 kg",
    image: "/products/aliv-ladoo.jpg",
    stock: 50,
    category: "Ladoo",
  },

  {
    id: "chirmure-bhadang",
    name: "Chirmure Bhadang",
    description:
      "Crispy spicy homemade chirmure bhadang.",
    price: 400,
    weight: "1 kg",
    image: "/products/chirmure-bhadang.jpg",
    stock: 50,
    category: "Snacks",
  },

  {
    id: "chivda",
    name: "Chivda",
    description:
      "Traditional crispy homemade chivda.",
    price: 400,
    weight: "1 kg",
    image: "/products/chivda.jpg",
    stock: 50,
    category: "Snacks",
  },
];

const dataDir = path.join(
  process.cwd(),
  "product-data"
);

const dataFile = path.join(
  dataDir,
  "products.json"
);

function ensureDataFile() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, {
      recursive: true,
    });
  }

  if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(
      dataFile,
      JSON.stringify(
        defaultProducts,
        null,
        2
      ),
      "utf8"
    );
  }
}

function normalizeCategory(
  category: unknown
): Category {
  if (
    category === "Chakli" ||
    category === "Ladoo" ||
    category === "Faral" ||
    category === "Snacks"
  ) {
    return category;
  }

  return "Faral";
}

function normalizeProduct(
  product: Partial<Product>,
  index: number
): Product {
  return {
    id:
      product.id ||
      `product-${index + 1}`,

    name:
      product.name ||
      "Morya Product",

    description:
      product.description ||
      "Fresh homemade traditional product.",

    price:
      typeof product.price === "number"
        ? product.price
        : Number(product.price) || 0,

    weight:
      product.weight ||
      "1 kg",

    image:
      typeof product.image === "string" &&
      product.image.trim() !== ""
        ? product.image
        : "/products/chakli.jpg",

    stock:
      typeof product.stock === "number"
        ? product.stock
        : Number(product.stock) || 0,

    category:
      normalizeCategory(
        product.category
      ),
  };
}

function getProducts(): Product[] {
  ensureDataFile();

  try {
    const file =
      fs.readFileSync(
        dataFile,
        "utf8"
      );

    const parsed =
      JSON.parse(file);

    if (!Array.isArray(parsed)) {
      return defaultProducts;
    }

    return parsed.map(
      (product, index) =>
        normalizeProduct(
          product,
          index
        )
    );
  } catch (error) {
    console.error(
      "Products read error:",
      error
    );

    return defaultProducts;
  }
}

/* =========================
   GET
========================= */

export async function GET() {
  try {
    const products =
      getProducts();

    return NextResponse.json(
      {
        success: true,
        products,
      },
      {
        status: 200,
        headers: {
          "Cache-Control":
            "no-store, no-cache, must-revalidate",
        },
      }
    );
  } catch (error) {
    console.error(
      "GET products error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          "Unable to load products.",
        products:
          defaultProducts,
      },
      {
        status: 200,
      }
    );
  }
}

/* =========================
   POST
========================= */

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    const {
      name,
      description,
      price,
      weight,
      image,
      stock,
      category,
    } = body;

    if (
      !name ||
      price === undefined
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Product name and price are required.",
        },
        {
          status: 400,
        }
      );
    }

    const products =
      getProducts();

    const newProduct: Product = {
      id:
        `product-${Date.now()}`,

      name:
        String(name),

      description:
        String(
          description || ""
        ),

      price:
        Number(price),

      weight:
        String(
          weight || "1 kg"
        ),

      image:
        typeof image === "string" &&
        image.trim() !== ""
          ? image
          : "/products/chakli.jpg",

      stock:
        Number(stock) || 0,

      category:
        normalizeCategory(
          category
        ),
    };

    products.push(
      newProduct
    );

    ensureDataFile();

    fs.writeFileSync(
      dataFile,
      JSON.stringify(
        products,
        null,
        2
      ),
      "utf8"
    );

    return NextResponse.json(
      {
        success: true,
        product:
          newProduct,
        products,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(
      "POST product error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          "Unable to create product.",
      },
      {
        status: 500,
      }
    );
  }
}

/* =========================
   DELETE
========================= */

export async function DELETE(
  request: Request
) {
  try {
    const body =
      await request.json();

    const id =
      body.id;

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Product ID is required.",
        },
        {
          status: 400,
        }
      );
    }

    const products =
      getProducts();

    const exists =
      products.some(
        (product) =>
          product.id === id
      );

    if (!exists) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Product not found.",
        },
        {
          status: 404,
        }
      );
    }

    const updatedProducts =
      products.filter(
        (product) =>
          product.id !== id
      );

    ensureDataFile();

    fs.writeFileSync(
      dataFile,
      JSON.stringify(
        updatedProducts,
        null,
        2
      ),
      "utf8"
    );

    return NextResponse.json({
      success: true,
      products:
        updatedProducts,
    });
  } catch (error) {
    console.error(
      "DELETE product error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          "Unable to delete product.",
      },
      {
        status: 500,
      }
    );
  }
}