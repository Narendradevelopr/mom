import React, { useEffect, useState } from "react";

function Center() {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    const carData = [
      {
        id: 1,
        name: "Nissan X-Trail",
        image:
          "https://images.hindustantimes.com/auto/img/2022/10/17/600x338/Nissan_X-Trail-2022_1665994845216_1665994845372_1665994845372.jpg",
        price: "₹30 Lakh",
      },
      {
        id: 2,
        name: "Hyundai Creta",
        image:
          "https://www.shutterstock.com/image-photo/side-view-red-sedan-car-600nw-2512968427.jpg",
        price: "₹12 Lakh",
      },
      {
        id: 3,
        name: "Tata Harrier",
        image:
          "https://static.vecteezy.com/system/resources/thumbnails/051/565/283/small/side-view-of-white-sports-sedan-car-isolated-on-white-background-with-clipping-path-photo.jpg",
        price: "₹15 Lakh",
      },
      {
        id: 1,
        name: "Nissan X-Trail",
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQed5RPyVe00n1d6F31LaW2KWaTh6wT_3HfFCuQXz6Jz2b4n6pcR2n7gWRbE2giytQCNb0&usqp=CAU",
        price: "₹30 Lakh",
      },
      {
        id: 2,
        name: "Hyundai Creta",
        image:
          "https://www.shutterstock.com/image-photo/side-view-red-sedan-car-600nw-2512968427.jpg",
        price: "₹12 Lakh",
      },
      {
        id: 3,
        name: "Tata Harrier",
        image:
          "https://stimg.cardekho.com/images/carexteriorimages/630x420/Mahindra/Scorpio/10764/1749625690756/front-left-side-47.jpg?impolicy=resize&imwidth=480",
        price: "₹15 Lakh",
      },
{
        id: 2,
        name: "Hyundai Creta",
        image:
          "https://www.shutterstock.com/image-photo/side-view-red-sedan-car-600nw-2512968427.jpg",
        price: "₹12 Lakh",
      },
      {
        id: 3,
        name: "Tata Harrier",
        image:
          "https://stimg.cardekho.com/images/carexteriorimages/630x420/Mahindra/Scorpio/10764/1749625690756/front-left-side-47.jpg?impolicy=resize&imwidth=480",
        price: "₹15 Lakh",
      },


    ];

    setCars(carData);
  }, []);

  return (
    <div style={styles.container}>
      {cars.map((car) => (
        <div key={car.id} style={styles.card}>
          <img src={car.image} alt={car.name} style={styles.image} />
          <h3>{car.name}</h3>
          <p style={styles.price}>{car.price}</p>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    justifyContent: "center",
    padding: "20px",
    backgroundColor: "#a4b5d8ff",
  },
  card: {
    width: "250px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "10px",
    textAlign: "center",
    backgroundColor: "#a4b5d8ff",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
   cursor: "ponter",
  },
  image: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "6px",
  },
  price: {
    fontWeight: "bold",
    color: "#333",
  },
};

export default Center;
