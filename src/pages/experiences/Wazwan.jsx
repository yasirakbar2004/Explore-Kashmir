import React from "react";
import "./All.css";

const Wazwan = () => {
    const dishes = [

        // MEAT CLASSICS
        {
            name: "Rista",
            image: "https://salasdaily.com/cdn/shop/products/logo_df70f0c0-a0af-4cbc-a848-f7f9964e105c_720x.jpg?v=1671681891",
            desc: "Signature meatballs cooked in fiery red gravy with saffron and Kashmiri chilies.",
        },
        {
            name: "Rogan Josh",
            image: "https://cdn.shopify.com/s/files/1/0607/9243/9042/products/roganjosh_large.webp?v=1676197480",
            desc: "Tender lamb cooked slowly with aromatics and Mawal flower for its deep red color.",
        },
        {
            name: "Gushtaba",
            image: "https://imagecdn.farziengineer.co/cambaytiger/hosted/Mutton_Gushtaba-df649a1791c8.png",
            desc: "The grand finale—large velvety meatballs in a tangy yogurt gravy.",
        },

        // KEBABS & FRIED ITEMS
        {
            name: "Seekh Kabab",
            image: "https://c.ndtvimg.com/2020-01/a39okhfk_620_625x300_21_January_20.jpg",
            desc: "Minced meat skewers grilled over charcoal, lightly spiced and smoky.",
        },
        {
            name: "Tabak Maaz",
            image: "https://imagecdn.farziengineer.co/cambaytiger/hosted/Tabak_Maaz-d2cc53c5c44d.png",
            desc: "Lamb ribs simmered in yogurt and fried in pure ghee until crisp and golden.",
        },

        // CHICKEN DISHES (IMPORTANT FOR TOURISTS)
        {
            name: "Chicken Yakhni",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRFNuPg1MBV6Xq4kuERLEXHTx0ygpq6TiRPA&s",
            desc: "Mild chicken curry cooked in yogurt and cardamom—soft and aromatic.",
        },
        {
            name: "Chicken Korma",
            image: "https://afghancooks.com/wp-content/uploads/2022/09/IMG-1912-jpg-scaled.jpg",
            desc: "Rich chicken gravy with traditional Kashmiri spices.",
        },
        {
            name: "Chicken Kabab",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEb-zL5-u1K4FBDPQsCnZg5OisNSNuqEa3eg&s",
            desc: "Juicy chicken pieces grilled to perfection with mild spices.",
        },

        // LIGHT & BALANCING DISHES
        {
            name: "Daniwal Korma",
            image: "https://www.vmcdn.ca/f/files/glaciermedia/import/lmp-all/815991-VKA-korma-596701.jpg;w=960",
            desc: "Light green lamb curry rich in fresh coriander flavors.",
        },
        {
            name: "Aab Gosht",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZSZsAZRzjhMtn0va-kvqKcKE-nbJT_AB5oA&s",
            desc: "Mild lamb cooked in creamy milk gravy with cardamom.",
        },
        {
            name: "Haakh",
            image: "https://images.unsplash.com/photo-1543353071-873f17a7a088",
            desc: "Simple Kashmiri collard greens to balance heavy meat dishes.",
        },


    ];

    return (
        <div className="wazwan-wrapper">
            {/* HERO */}
           


            {/* INTRO */}
            <section className="wazwan-intro container">
                <h2>The Royal Wazwan Experience</h2>
                <p>
                    Wazwan is not just food — it is a centuries-old culinary tradition
                    prepared by master chefs called <strong>Vastas</strong>, served with
                    ritual, respect, and royal flavors.
                </p>
            </section>

            {/* DISH GALLERY */}
            <section className="wazwan-menu container">
                <h2>Must-Have Wazwan Dishes</h2>

                <div className="dish-grid">
                    {dishes.map((dish, index) => (
                        <div className="dish-card" key={index}>
                            <img src={dish.image} alt={dish.name} />
                            <div className="dish-info">
                                <h3>{dish.name}</h3>
                                <p>{dish.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* TRADITION */}
            <section className="wazwan-tradition">
                <div className="container">
                    <h2>Tradition & Etiquette</h2>

                    <div className="tradition-grid">
                        <div>
                            <h4>The Trami</h4>
                            <p>
                                A large engraved copper plate shared by four people, symbolizing
                                unity and togetherness.
                            </p>
                        </div>

                        <div>
                            <h4>The Tash-t-Nari</h4>
                            <p>
                                A traditional hand-washing ritual before the feast begins.
                            </p>
                        </div>

                        <div>
                            <h4>The Vasta</h4>
                            <p>
                                The master chef who spends decades perfecting the art of Wazwan.
                            </p>
                        </div>
                    </div>
                </div>
            </section>


        </div>
    );
};

export default Wazwan;
