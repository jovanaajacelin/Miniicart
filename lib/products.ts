// lib/products.ts

export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
  }
  
  export const products: Product[] = [
    {
      id: "1",
      name: "white full sleeve dress",
      price: 1500,
      image: "/products/white-dress.jpg",
      description:
        "Square Neck Flare Sleeve Ruched Bust Dress in White is the kind of soft glam that feels fresh and timeless. With puffed flare sleeves and a gently ruched bust, it brings a dreamy silhouette with vintage energy.",
    },
    {
      id: "2",
      name: "Halter neck bodycon",
      price: 1499,
      image: "/products/black-halterneck.jpg",
      description:
        "This black mermaid dress is your sleek and confident moment. With a halter neckline, open back, and curve-hugging fit, it’s made to turn heads.",
    },
    {
      id: "3",
      name: "Satin slip dress",
      price: 2299,
      image: "/products/satin-dress.jpg",
      description:
        "Fitted maxi dress with a V-shaped neckline, spaghetti shoulder straps and pleats at one side to create a draped effect. Concealed zip at the back. Lined.",
    },
    {
      id: "4",
      name: "Floral midi dress",
      price: 1999,
      image: "/products/midi-dress.jpg",
      description:
        "Calf-length dress in an airy weave. Fitted bodice with shaping seams at the front, wide smocking at the back, adjustable shoulder straps. Gathered seam at the waist and a flared skirt. Cotton voile lining.",
    },
    {
      id: "5",
      name: "Back bandeau dress",
      price: 1499,
      image: "/products/back-bandeau-dress.jpg",
      description:
        "This black mermaid dress is your sleek and confident moment. With a halter neckline, open back, and curve-hugging fit, it’s made to turn heads.",
    },
    {
      id: "6",
      name: "A line long sleeveless chiffon dress",
      price: 2299,
      image: "/products/lemon-yellow.jpg",
      description:
        "This lemon yellow bridesmaid dress exudes sensuality and elegance. The chiffon fabric drapes gracefully, while the keyhole and backless design add a touch of allure.",
    },
    {
      id: "7",
      name: "Brown strapless mini dress",
      price: 1199,
      image: "/products/strapless-minidress.jpg",
      description:
        "Introducing our Strapless Chocolate Mini Dress With Cinched Waist. This strapless mini dress brings soft drama to your wardrobe — it's cute, bold, and totally dance-floor ready.",
    },
    {
      id: "8",
      name: "V-Neck Waist Cinching A-Line Dress",
      price: 1499,
      image: "/products/waist-clinching-dress.jpg",
      description:
        "Pink Casual, Sexy Collar Sleeveless Woven Fabric Plain A Line Embellished Non-Stretch Women Clothing.",
    },
    {
      id: "9",
      name: "Black square neck mini dress",
      price: 2499,
      image: "/products/black-square-neck.jpg",
      description:
        "Introducing our Ruched Square Neck Mini Dress in Black. This square neck mini dress combines clean structure with soft detail featuring a ruched bust and body-hugging fit that makes it feel polished without being extra.",
    },
    {
      id: "10",
      name: "Women flare sheer dress",
      price: 2199,
      image: "/products/flare-sheer-dress.jpg",
      description:
        "Lace dress perfect for a party or any occasion where you want to feel like a woman, complemented by a delicate tassel finish on the long sleeve.",
    },
    {
      id: "11",
      name: "Loose strap V-Neck dress",
      price: 1499,
      image: "/products/blue-dress.jpg",
      description:
        "Women's New Arrivals Spring Summer Resort/Beach Inspired Loose Strap V-Neck Contrast Lace Open Front Bowknot Waist A-Line Mini Dress. Blue casual sleeveless knitted fabric colorblock, plain cami with medium stretch.",
    },
    {
      id: "12",
      name: "Lace top",
      price: 999,
      image: "/products/lace-top.jpg",
      description:
        "Women's Y2K Top Contrast Lace Ruched Tie Back V Neck Cami Halter Top.",
    },
    {
      id: "13",
      name: "Casual Floral Print Pleated Camisole Top",
      price: 999,
      image: "/products/blue-top.jpg",
      description:
        "Blue Sexy Collar Flocking Plain Halter Embellished Medium Stretch Women Clothing.",
    },
    {
      id: "14",
      name: "Lace holiday strapless top",
      price: 1499,
      image: "/products/strapless-top.jpg",
      description:
        "Pink Casual Collar Sleeveless Knitted Fabric Colorblock, Floral, Plants Embellished Medium Stretch Women Clothing.",
    },
    {
      id: "15",
      name: "Floral top",
      price: 1399,
      image: "/products/floral-top.jpg",
      description:
        "Women's Tie Front Bell Sleeve T-Shirt, Vintage Outfit.",
    },
  ];
  
  