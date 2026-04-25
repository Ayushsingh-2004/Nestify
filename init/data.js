const sampleListings = [
  {
    title: "Sunset Shores Cottage",
    description: "Enjoy stunning ocean views from this peaceful seaside spot",
    image: { url: "https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.istockphoto.com%2Fphotos%2Fbeach-villa&psig=AOvVaw0FVqDsb98nhhA-lYriF0F1&ust=1755877606361000&source=images&cd=vfe&opi=89978449&ved=0CBIQjRxqFwoTCLC4hvqfnI8DFQAAAAAdAAAAABAK", filename: "villa1.jpg" },
    price: 1493,
    location: "Malibu",
    country: "United States"
  },
  {
    title: "Pastel Palms Beach Bungalow",
    description: "Pastel hues, palm trees and breezy interiors await",
    image: { url: "https://example.com/images/beach2.png", filename: "beach2.png" },
    price: 897,
    location: "Santa Monica",
    country: "United States"
  },
  {
    title: "Mint-Green Victorian Beach House",
    description: "Victorian charm meets relaxing beachfront lifestyle",
    image: { url: "https://example.com/images/house3.jpeg", filename: "house3.jpeg" },
    price: 1777,
    location: "Cape May",
    country: "United States"
  },
  {
    title: "Mint-Green Victorian Beach House",
    description: "Victorian charm meets relaxing beachfront lifestyle",
    image: { url: "https://example.com/images/victorian4.png", filename: "victorian4.png" },
    price: 1759,
    location: "Cape May",
    country: "United States"
  },
  {
    title: "Pastel Palms Beach Bungalow",
    description: "Pastel hues, palm trees and breezy interiors await",
    image: { url: "https://example.com/images/beach5.jpg", filename: "beach5.jpg" },
    price: 995,
    location: "Santa Monica",
    country: "United States"
  },
  {
    title: "Sunset Shores Cottage",
    description: "Enjoy stunning ocean views from this peaceful seaside spot",
    image: { url: "https://example.com/images/villa6.jpg", filename: "villa6.jpg" },
    price: 1585,
    location: "Malibu",
    country: "United States"
  },
  {
    title: "Mint-Green Victorian Beach House",
    description: "Victorian charm meets relaxing beachfront lifestyle",
    image: { url: "https://example.com/images/house7.png", filename: "house7.png" },
    price: 1707,
    location: "Cape May",
    country: "United States"
  },
  {
    title: "Mint-Green Victorian Beach House",
    description: "Victorian charm meets relaxing beachfront lifestyle",
    image: { url: "https://example.com/images/victorian8.jpeg", filename: "victorian8.jpeg" },
    price: 1931,
    location: "Cape May",
    country: "United States"
  },
  {
    title: "Pastel Palms Beach Bungalow",
    description: "Pastel hues, palm trees and breezy interiors await",
    image: { url: "https://example.com/images/beach9.png", filename: "beach9.png" },
    price: 832,
    location: "Santa Monica",
    country: "United States"
  },
  {
    title: "Pastel Palms Beach Bungalow",
    description: "Pastel hues, palm trees and breezy interiors await",
    image: { url: "https://example.com/images/beach10.jpg", filename: "beach10.jpg" },
    price: 975,
    location: "Santa Monica",
    country: "United States"
  },
  {
    title: "Mint-Green Victorian Beach House",
    description: "Victorian charm meets relaxing beachfront lifestyle",
    image: { url: "https://example.com/images/house11.png", filename: "house11.png" },
    price: 1719,
    location: "Cape May",
    country: "United States"
  },
  {
    title: "Sunset Shores Cottage",
    description: "Enjoy stunning ocean views from this peaceful seaside spot",
    image: { url: "https://example.com/images/villa12.jpeg", filename: "villa12.jpeg" },
    price: 1493,
    location: "Malibu",
    country: "United States"
  },
  {
    title: "Pastel Palms Beach Bungalow",
    description: "Pastel hues, palm trees and breezy interiors await",
    image: { url: "https://example.com/images/beach13.png", filename: "beach13.png" },
    price: 897,
    location: "Santa Monica",
    country: "United States"
  },
  {
    title: "Mint-Green Victorian Beach House",
    description: "Victorian charm meets relaxing beachfront lifestyle",
    image: { url: "https://example.com/images/house14.jpg", filename: "house14.jpg" },
    price: 1777,
    location: "Cape May",
    country: "United States"
  },
  {
    title: "Mint-Green Victorian Beach House",
    description: "Victorian charm meets relaxing beachfront lifestyle",
    image: { url: "https://example.com/images/victorian15.png", filename: "victorian15.png" },
    price: 1759,
    location: "Cape May",
    country: "United States"
  },
  {
    title: "Pastel Palms Beach Bungalow",
    description: "Pastel hues, palm trees and breezy interiors await",
    image: { url: "https://example.com/images/beach16.jpeg", filename: "beach16.jpeg" },
    price: 995,
    location: "Santa Monica",
    country: "United States"
  },
  {
    title: "Sunset Shores Cottage",
    description: "Enjoy stunning ocean views from this peaceful seaside spot",
    image: { url: "https://example.com/images/villa17.jpg", filename: "villa17.jpg" },
    price: 1585,
    location: "Malibu",
    country: "United States"
  },
  {
    title: "Mint-Green Victorian Beach House",
    description: "Victorian charm meets relaxing beachfront lifestyle",
    image: { url: "https://example.com/images/house18.png", filename: "house18.png" },
    price: 1707,
    location: "Cape May",
    country: "United States"
  },
  {
    title: "Mint-Green Victorian Beach House",
    description: "Victorian charm meets relaxing beachfront lifestyle",
    image: { url: "https://example.com/images/victorian19.jpeg", filename: "victorian19.jpeg" },
    price: 1931,
    location: "Cape May",
    country: "United States"
  },
  {
    title: "Pastel Palms Beach Bungalow",
    description: "Pastel hues, palm trees and breezy interiors await",
    image: { url: "https://example.com/images/beach20.png", filename: "beach20.png" },
    price: 832,
    location: "Santa Monica",
    country: "United States"
  },
  {
    title: "Pastel Palms Beach Bungalow",
    description: "Pastel hues, palm trees and breezy interiors await",
    image: { url: "https://example.com/images/beach21.jpg", filename: "beach21.jpg" },
    price: 975,
    location: "Santa Monica",
    country: "United States"
  },
  {
    title: "Mint-Green Victorian Beach House",
    description: "Victorian charm meets relaxing beachfront lifestyle",
    image: { url: "https://example.com/images/house22.png", filename: "house22.png" },
    price: 1719,
    location: "Cape May",
    country: "United States"
  }
];

module.exports = {data : sampleListings}; 