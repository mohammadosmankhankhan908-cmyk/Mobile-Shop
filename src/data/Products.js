import iphone16 from "../assets/iphone16.jpg"
import SamsungS25 from "../assets/SamsungS25.jpg"
import Dell from "../assets/DellComputer.jpg"
import Mac from "../assets/MacBook2.jpg"
import GamingPC from "../assets/GamingPC3.jpg"
import HeadPhone from "../assets/SonyHeadphone2.jpg"
import Nokia from "../assets/Nokia.jpg"
import GamePC from "../assets/GamingPC2.jpg" 
const products = [
  {
    id: 1,
    name: "iPhone 16 Pro",
    category: "Mobile",
    price: 80000,
  
    description: "Premium smartphone with advanced camera.",
    image : iphone16
  },
  {
    id: 2,
    name: "Samsung Galaxy S25",
    category: "Mobile",
    price: 65499,
    
    description: "Powerful Android smartphone.",
    image : SamsungS25
  },
  {
    id: 3,
    name: "Dell XPS 15",
    category: "Laptop",
    price: 149999,
    description: "Professional laptop for developers.",
    image : Dell
  },
  {
    id: 4,
    name: "MacBook Pro",
    category: "Laptop",
    price: 180000,
    description: "High-performance laptop.",
    image : Mac
  },
  {
    id: 5,
    name: "Gaming Computer",
    category: "Computer",
    price: 120000,
    description: "Powerful desktop gaming computer.",
    image :GamingPC
  },
  {
    id: 6,
    name: "Sony Headphones",
    category: "Headphones",
    price: 999,
    description: "Wireless noise-cancelling headphones.",
    image : HeadPhone
  },
  {
    id: 7,
    name: "Nokia",
    category : "Mobile",
    price: "999",
    description: "Sang PI Mobile",
    image:Nokia
  },
  {
     id: 8,
    name: "Gaming Computer",
    category: "Computer",
    price: 140000,
    description: "Powerful desktop gaming computer.",
    image :GamePC
  }
];

export default products;
