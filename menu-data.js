window.PARSANI_MENU = (() => {
  const categories = {
    starters: [
      ["Vegetable Samosas","Crispy pastry filled with spiced potatoes and peas, served with tamarind chutney","475","Indian","Vegetarian","Mild","Gluten, nuts",14477873],
      ["Fried Food Sprinkled with Leaves","A delicious fried food sprinkled with leaves and ketchup","399","Indian","Vegetarian","Mild","Gluten",9328471],
      ["Green Salad","A fresh mix of colorful vegetables neatly arranged on a ceramic plate, offering a healthy and vibrant meal","259","Continental","Vegan","None","None",8743877],
      ["Tomatoes, Quail Eggs and Croutons","An appetizer made of tomatoes, quail eggs and croutons","350","Mediterranean","Non-Vegetarian","Mild","Egg, gluten",16855662],
      ["Türkiye Special","Delicious stuffed grape leaves with lemon on plate","499","Turkish","Vegan","Mild","None",31928141],
      ["Flatlay For Best","A flatlay of a food on a wooden chopping board","750","Continental","Vegetarian","Mild","Gluten",9101561],
      ["Fried Shrimp","Golden fried shrimp with tangy dipping sauce","250","Coastal","Non-Vegetarian","Medium","Shellfish, gluten",36657668],
      ["Pinwheel Rolls","Savory pinwheel rolls with dipping sauce","450","Continental","Vegetarian","Mild","Gluten, dairy",29173095],
      ["Steamed Momos","Delicate dumplings on a tray","435","Tibetan","Non-Vegetarian","Medium","Gluten, soy",12716784],
      [">Bruschetta","Bruschetta dish on a white plate","435","Italian","Vegetarian","Mild","Gluten",6399816],
      ["Gourmet Indian Cuisine with Cocktails","Gourmet Indian cuisine presented with carefully paired cocktails","435","Indian","Non-Vegetarian","Medium","Mustard",32318576],
      ["Vegetable Kebabs","Gourmet plated vegetable kebabs with garnish","555","Indian","Vegetarian","Medium","Sesame",36701474],
      ["Fried Dishes with Orange Juice","Assorted fried dishes in a white ceramic plate","555","Indian","Non-Vegetarian","Medium","Gluten",7468597],
      ["Manchurian","Delicious Indo-Chinese cuisine Manchurian dish","220","Indo-Chinese","Vegetarian","Medium","Soy, gluten",29631489],
      ["Caprese Salad","A plate with tomatoes, mozzarella and basil","350","Italian","Vegetarian","None","Dairy",27662746],
      ["Panner Tikka","Succulent cubes of paneer marinated in spiced yogurt, skewered with veggies, and grilled to smoky perfection","590","Indian","Vegetarian","Medium","Dairy",29173105],
      ["Tandoori Sweet Corn","Juicy corn on the cob marinated with spiced yogurt and roasted in the tandoor for a smoky, flavorful bite","92","Indian","Vegetarian","Medium","Dairy",27551886],
      ["Tangdi Kebab","Tender chicken drumsticks marinated in creamy yogurt and spices, roasted in the tandoor for a smoky, juicy flavor","692","Indian","Non-Vegetarian","Medium","Dairy",13065186],
      ["Mushroom Pepper Fry","Tender mushrooms tossed with crushed pepper, curry leaves and caramelized onions","365","Indian","Vegan","Hot","None",3184192],
      ["Paneer Malai Croquettes","Creamy paneer croquettes with herbs and a crisp golden shell","420","Fusion","Vegetarian","Mild","Dairy, gluten",1640772],
      ["Chicken 65","South Indian-style crispy chicken with curry leaves and fiery red chilies","445","South Indian","Non-Vegetarian","Hot","Gluten",2474651],
      ["Fish Amritsari","Crisp spiced fish fillets served with mint chutney","525","Punjabi","Non-Vegetarian","Medium","Fish, gluten",3763847],
      ["Hara Bhara Kebab","Spinach and green pea patties served with a fresh herb chutney","385","Indian","Vegan","Mild","None",1640777],
      ["Cheese Corn Balls","Golden cheese and sweet corn bites with a creamy centre","395","Fusion","Vegetarian","Mild","Dairy, gluten",70497],
      ["Sushi","Delicate rolls of seasoned rice with fresh fillings of seafood, vegetables or tofu","692","Japanese","Non-Vegetarian","Mild","Soy, fish",28701155]
    ],
    mains: [
      ["Butter Chicken","Tender chicken in a rich, creamy tomato sauce with aromatic spices","1895","North Indian","Non-Vegetarian","Medium","Dairy, nuts",2673353],
      ["Tandoori Mixed Grill","Selection of marinated meats and seafood cooked in our traditional clay oven","2495","North Indian","Non-Vegetarian","Medium","Dairy",8969237],
      ["Palak Paneer","Cottage cheese cubes in a creamy spinach sauce with fenugreek","1695","North Indian","Vegetarian","Mild","Dairy",8625948],
      ["Paneer Butter Masala","Paneer in a silky tomato, butter and cashew gravy","495","North Indian","Vegetarian","Medium","Dairy, nuts",2474651],
      ["Biryani (Hyderabadi / Lucknowi)","Fragrant basmati rice layered with spiced marinated meat and slow-cooked to perfection","695","Hyderabadi","Non-Vegetarian","Medium","Dairy, nuts",12737656],
      ["Chicken Rogan Josh","Tender chicken in a warming Kashmiri-style aromatic gravy","595","Kashmiri","Non-Vegetarian","Hot","Dairy",5410401],
      ["Dal Makhani","Slow-simmered black lentils finished with butter and cream","425","Punjabi","Vegetarian","Mild","Dairy",1470502],
      ["Mutton Korma","Succulent mutton cooked in a delicate saffron and nut gravy","745","Awadhi","Non-Vegetarian","Medium","Dairy, nuts",6419730],
      ["Kadai Paneer","Paneer and peppers tossed in a rustic tomato-capsicum masala","465","North Indian","Vegetarian","Medium","Dairy",958545],
      ["Malai Kofta","Soft dumplings in a velvety cashew and cream sauce","485","North Indian","Vegetarian","Mild","Dairy, nuts",2097090],
      ["Chicken Chettinad","Fiery South Indian chicken with roasted spices and curry leaves","625","Tamil Nadu","Non-Vegetarian","Hot","Nuts",9609844],
      ["Fish Curry","Fresh fish simmered in a tangy coastal curry","685","Goan","Non-Vegetarian","Medium","Fish",8969238],
      ["Prawn Masala","Prawns cooked in a fragrant onion-tomato masala","775","Coastal","Non-Vegetarian","Medium","Shellfish",699953],
      ["Vegetable Kolhapuri","Mixed vegetables cooked in a bold Kolhapuri spice gravy","445","Maharashtrian","Vegan","Hot","Peanuts",1435904],
      ["Chana Masala","Chickpeas simmered with ginger, tomato and roasted spices","365","North Indian","Vegan","Medium","None",4198028],
      ["Rajma Masala","Red kidney beans in a slow-cooked, deeply spiced tomato gravy","375","Punjabi","Vegan","Medium","None",5410401],
      ["Navratan Korma","Nine vegetables and paneer in a rich, aromatic royal gravy","525","Mughlai","Vegetarian","Mild","Dairy, nuts",5944562],
      ["Lamb Vindaloo","Tender lamb in a sharp, warming Goan chilli vinegar curry","765","Goan","Non-Vegetarian","Hot","Mustard",6605214],
      ["Chicken Tikka Masala","Charred chicken in a spiced tomato and cream sauce","645","Punjabi","Non-Vegetarian","Medium","Dairy",9609844],
      ["Thai Green Curry","Vegetables and coconut curry infused with Thai basil","545","Thai","Vegan","Medium","Soy",2347311],
      ["Teriyaki Chicken","Glazed chicken with rice and seasonal vegetables","625","Japanese","Non-Vegetarian","Medium","Soy, gluten",1860204],
      ["Handi Biryani","Rice and meat sealed and slow-cooked in a traditional handi","715","Indian","Non-Vegetarian","Medium","Dairy, nuts",1234567],
      ["Vegetable Thai Noodles","Wok-tossed noodles with vegetables and aromatic Thai sauces","445","Thai","Vegan","Medium","Soy, gluten",1640772],
      ["Grilled Chicken Alfredo","Creamy pasta with herb-grilled chicken and parmesan","675","Italian","Non-Vegetarian","Mild","Dairy, gluten",1528017],
      ["Royal Thali","A complete dining experience of seasonal regional specialties","895","Indian","Vegetarian","Medium","Dairy, gluten",958545]
    ],
    drinks: [
      ["Mango Lassi","Traditional yogurt drink blended with ripe mangoes and cardamom","495","Indian","Vegetarian","None","Dairy",3625372],
      ["Masala Chai","Traditional Indian tea brewed with aromatic spices and herbs","395","Indian","Vegetarian","None","Dairy",20270270],
      ["Tea and Ginger Roots","Fresh tea brewed with aromatic ginger roots for soothing warmth","495","Indian","Vegan","None","None",20270270],
      ["Indian Spiced Old Fashioned","Bourbon infused with cardamom, cinnamon and orange bitters","1295","Indian Fusion","Non-Vegetarian","None","Alcohol",1267320],
      ["Fresh Lime Soda","Sparkling lime refresher, sweet or salted","225","Indian","Vegan","None","None",969254],
      ["Virgin Mojito","Fresh mint and lime crushed with chilled soda","295","Caribbean","Vegan","None","None",338834],
      ["Blue Lagoon","Citrus mocktail with blue curaçao syrup and soda","325","International","Vegan","None","None",2789328],
      ["Cold Coffee","Creamy chilled coffee topped with a light foam","295","International","Vegetarian","None","Dairy",312418],
      ["Masala Cola","Cola brightened with Indian spices and lime","245","Fusion","Vegan","Mild","None",1300955],
      ["Pineapple Punch","Juicy pineapple drink chilled with citrus","285","Tropical","Vegan","None","None",96974],
      ["Rose Sharbat","Fragrant rose drink served over crushed ice","225","Indian","Vegan","None","None",1028637],
      ["Kokum Cooler","Tangy coastal kokum blended with cumin and mint","255","Coastal","Vegan","None","None",1485805],
      ["Tender Coconut Cooler","Sweet tender coconut with lime and basil","325","Coastal","Vegan","None","None",612825],
      ["Watermelon Mint Cooler","Fresh watermelon and mint served ice-cold","275","International","Vegan","None","None",1337825],
      ["Aam Panna","Refreshing raw mango cooler seasoned with roasted cumin","245","Indian","Vegan","None","None",47730],
      ["Peach Iced Tea","Black tea infused with ripe peach and ice","275","International","Vegan","None","None",544117],
      ["Lemon Ginger Tea","Soothing hot tea brewed with fresh ginger and lemon","195","Indian","Vegan","None","None",159134],
      ["Espresso","A concentrated, aromatic shot of premium coffee","225","Italian","Vegan","None","None",302899],
      ["Cappuccino","Espresso finished with steamed milk and a soft foam","275","Italian","Vegetarian","None","Dairy",414645],
      ["Hot Chocolate","Dark chocolate blended into creamy hot milk","325","International","Vegetarian","None","Dairy",3405474],
      ["Classic Lassi","Hand-churned yogurt drink with a pinch of salt or sugar","245","Indian","Vegetarian","None","Dairy",594672],
      ["Buttermilk","Spiced salted chaas finished with cumin","175","Indian","Vegetarian","None","Dairy",6419723],
      ["Mint Lemonade","Fresh lemon, mint and sparkling water","265","International","Vegan","None","None",969249],
      ["Berry Spritzer","Mixed berries and sparkling soda with lemon","315","International","Vegan","None","None",1024359],
      ["Sparkling Water","Chilled premium sparkling mineral water","195","International","Vegan","None","None",416528]
    ],
    desserts: [
      ["Gulab Jamun","Soft milk solids dumplings soaked in rose and cardamom syrup","140","Indian","Vegetarian","None","Dairy, gluten",7449105],
      ["Crème Brûlée with Fruit","Crisp caramelized sugar crust served with fresh seasonal fruits","395","French","Vegetarian","None","Dairy, egg",5638531],
      ["Raspberry Tartlets & Coffee Beans","Yummy raspberry tartlets placed on a table amid coffee beans","395","French","Vegetarian","None","Dairy, gluten",5951564],
      ["Delicious Dessert","Delicious dessert with fresh fruit presentation","195","International","Vegetarian","None","Dairy",31768947],
      ["Malpua with Rabri","Warm saffron pancakes topped with thick sweetened rabri","325","Indian","Vegetarian","None","Dairy, gluten",18488303],
      ["Kesar Rasmalai","Soft paneer discs soaked in saffron-infused milk","295","Indian","Vegetarian","None","Dairy, nuts",3026804],
      ["Chocolate Lava Cake","Warm chocolate cake with a molten chocolate centre","425","Continental","Vegetarian","None","Dairy, egg, gluten",2915284],
      ["New York Cheesecake","Dense baked cheesecake on a buttery biscuit base","445","American","Vegetarian","None","Dairy, egg, gluten",1120970],
      ["Tiramisu","Espresso-soaked layers with mascarpone cream","475","Italian","Vegetarian","None","Dairy, egg, gluten",6880219],
      ["Mango Panna Cotta","Silky cream set with mango puree and cardamom","425","Fusion","Vegetarian","None","Dairy",2205270],
      ["Kulfi Falooda","Creamy pistachio kulfi with rose falooda","285","Indian","Vegetarian","None","Dairy, nuts, gluten",10927366],
      ["Gajar Ka Halwa","Slow-cooked carrots finished with nuts and ghee","275","Indian","Vegetarian","None","Dairy, nuts",1527602],
      ["Motichoor Ladoo","Fine gram-flour pearls bound with fragrant syrup","225","Indian","Vegetarian","None","Dairy, nuts, gluten",6537680],
      ["Brownie Sundae","Fudge brownie, vanilla ice cream and chocolate sauce","395","American","Vegetarian","None","Dairy, gluten",3026808],
      ["Baklava","Layered filo pastry with nuts and honey","375","Middle Eastern","Vegan","None","Gluten, nuts",7217049],
      ["Warm Apple Pie","Spiced apples in a crisp pastry shell","365","American","Vegetarian","None","Dairy, gluten",7932],
      ["Chocolate Mousse","Airy dark chocolate mousse with cocoa nibs","395","French","Vegetarian","None","Dairy, egg",1120971],
      ["Phirni","Creamy ground-rice pudding scented with cardamom","245","Indian","Vegetarian","None","Dairy, nuts",14477873],
      ["Pistachio Ice Cream","Hand-churned ice cream with roasted pistachios","295","Italian","Vegetarian","None","Dairy, nuts",1352278],
      ["Vanilla Bean Crème Caramel","Silky caramel custard infused with vanilla bean","355","French","Vegetarian","None","Dairy, egg",3026804],
      ["Strawberry Cheesecake","Creamy cheesecake with bright strawberry topping","425","American","Vegetarian","None","Dairy, egg, gluten",1120970],
      ["Saffron Shrikhand","Hung yogurt sweetened with saffron and pistachio","295","Gujarati","Vegetarian","None","Dairy, nuts",10927366],
      ["Chocolate Brownie","Rich, fudgy brownie finished with sea salt","315","American","Vegetarian","None","Dairy, egg, gluten",2373520],
      ["Caramel Custard","Smooth baked custard with a glossy caramel top","345","European","Vegetarian","None","Dairy, egg",1481147],
      ["Kesari Bhaat","Warm saffron semolina pudding garnished with cashews","225","Indian","Vegetarian","None","Dairy, nuts, gluten",6419723]
    ],
    fast: [
      ["Classic Burger","Juicy beef patty with fresh lettuce, tomato and special sauce","399","American","Non-Vegetarian","Mild","Gluten, dairy, egg",2983101],
      ["Crispy Fries","Golden crispy french fries with seasoned salt","199","American","Vegan","None","None",1352264],
      ["Deluxe Hot Dog","Grilled sausage in soft bun with mustard and ketchup","299","American","Non-Vegetarian","Mild","Gluten, mustard",2641886],
      ["Margherita Pizza","Classic Italian pizza with fresh mozzarella and basil","499","Italian","Vegetarian","Mild","Gluten, dairy",2097090],
      ["Spicy Chicken Wings","Crispy fried wings tossed in spicy buffalo sauce","449","American","Non-Vegetarian","Hot","Gluten",2474661],
      ["Grilled Sandwich","Toasted bread with cheese, vegetables and mayo","249","Fusion","Vegetarian","Mild","Gluten, dairy, egg",11113034],
      ["Mexican Tacos","Authentic tacos with seasoned meat and fresh salsa","399","Mexican","Non-Vegetarian","Medium","Gluten",725991],
      ["Crispy Onion Rings","Crunchy battered onion rings with dipping sauce","179","American","Vegan","Mild","Gluten",1893556],
      ["Paneer Pizza","Stone-baked pizza topped with spiced paneer and peppers","549","Fusion","Vegetarian","Medium","Gluten, dairy",905847],
      ["Chicken Kathi Roll","Flaky paratha wrapped around spiced chicken and onions","345","Kolkata","Non-Vegetarian","Medium","Gluten, dairy",1600711],
      ["Veg Kathi Roll","Paratha roll with spiced vegetables and mint sauce","275","Kolkata","Vegetarian","Medium","Gluten, dairy",5949885],
      ["Loaded Nachos","Corn chips piled with cheese, salsa and jalapeños","399","Mexican","Vegetarian","Medium","Dairy",1109197],
      ["Chicken Shawarma","Roasted spiced chicken wrapped with garlic sauce","425","Middle Eastern","Non-Vegetarian","Medium","Gluten, dairy",6270544],
      ["Falafel Pita","Crisp chickpea falafel with vegetables and tahini","375","Middle Eastern","Vegan","Mild","Gluten, sesame",1639562],
      ["Club Sandwich","Triple-decker sandwich with chicken, cheese and vegetables","445","American","Non-Vegetarian","Mild","Gluten, dairy, egg",1600711],
      ["Corn Cheese Quesadilla","Toasted tortilla filled with corn, cheese and herbs","395","Mexican","Vegetarian","Mild","Gluten, dairy",1639563],
      ["Chicken Nuggets","Golden bite-sized chicken nuggets with ketchup","329","American","Non-Vegetarian","Mild","Gluten",6941028],
      ["Veg Spring Rolls","Crisp rolls filled with seasoned vegetables","295","Chinese","Vegan","Mild","Gluten, soy",7365965],
      ["Garlic Bread","Toasted bread brushed with garlic butter and herbs","225","Italian","Vegetarian","Mild","Gluten, dairy",841360],
      ["Cheese Garlic Bread","Garlic bread topped with bubbling mozzarella","275","Italian","Vegetarian","Mild","Gluten, dairy",1775043],
      ["French Toast","Golden toast with cinnamon sugar and maple syrup","325","American","Vegetarian","None","Gluten, dairy, egg",65114],
      ["Masala French Fries","Crispy fries dusted with chatpata Indian seasoning","215","Indian Fusion","Vegan","Medium","None",1583884],
      ["Chicken Burger","Grilled chicken patty with lettuce and house sauce","445","American","Non-Vegetarian","Mild","Gluten, dairy, egg",1639565],
      ["Veggie Burger","Seasoned vegetable patty with fresh salad and sauce","379","American","Vegetarian","Mild","Gluten, dairy",1639562],
      ["Supreme Pizza","Loaded pizza with vegetables, cheese and herbs","595","Italian","Vegetarian","Medium","Gluten, dairy",825058]
    ]
  };

  const spiceToLevel = (s) => s === "None" ? "None" : s;
  const items = [];
  Object.entries(categories).forEach(([key, rows]) => {
    const category = key === "mains" ? "Main Courses" : key === "fast" ? "Fast Foods" : key[0].toUpperCase() + key.slice(1);
    rows.forEach((row, i) => {
      const [name, description, price, cuisine, diet, spice, allergens, photoId] = row;
      items.push({
        id: `${key}-${String(i + 1).padStart(3, "0")}`,
        name, description, category, cuisine,
        diet, price: Number(price), prepTime: 12 + (i % 18),
        rating: (4.2 + ((i * 7) % 8) / 10).toFixed(1),
        bestseller: i % 7 === 0 || i === 0,
        available: true,
        chefRecommended: i % 9 === 0,
        spiceLevel: spiceToLevel(spice),
        allergens,
        image: `https://images.pexels.com/photos/${photoId}/pexels-photo-${photoId}.jpeg?auto=compress&cs=tinysrgb&w=900`
      });
    });
  });

  const recipes = [
    ["Classic Butter Chicken","Our signature butter chicken begins with overnight-marinated chicken, charred until just smoky, then folded through a slow-reduced tomato, butter and cashew sauce. It is finished with fenugreek and cream for a balanced, velvety finish. The dish is rested before service so the flavours settle. Served with warm bread, it reflects the generous warmth of Punjabi hospitality.","2673353","Butter chicken","North India","Medium","30 min","45 min","Medium","4","Grill the chicken over high heat, then briefly simmer it in the sauce. Stop the sauce before it splits.","Warm in a shallow bowl, finish with cream and fenugreek.","Chicken, yogurt, tomatoes, cashew, butter, cream, fenugreek"],
    ["Tandoori Mixed Grill","A generous platter of chicken, lamb and seafood takes on a deeply aromatic yogurt marinade. The proteins rest long enough to absorb ginger, garlic and toasted spices, then finish in intense tandoor heat. Each element remains distinct, with its own texture and seasoning. Lemon, onions and mint chutney cut through the smoke.","8969237","Tandoori grill","North India","Medium","40 min","25 min","Medium","6","Marinate each protein separately and use different skewers to keep textures correct.","Layer the meats over onion petals and finish with a torch of smoke.","Chicken, lamb, prawns, yogurt, spices, lemon"],
    ["Royal Hyderabadi Biryani","This royal biryani layers partially cooked basmati rice over gently spiced marinated meat. Saffron milk, fried onions and fresh herbs are scattered between the layers. It is sealed and cooked over low heat until the steam carries every aroma through the rice. The final reveal is dramatic, fragrant and generous.","12737656","Biryani","Hyderabad","Medium","45 min","60 min","Advanced","8","Seal the pot tightly and never lift the lid in the first cooking stage.","Serve directly from the sealed handi with cooling raita.","Basmati rice, lamb, yogurt, saffron, fried onion, mint"],
    ["Malpua with Rabri","Golden malpuas are crisp at the edge and soft at the centre, scented with fennel and cardamom. They are briefly soaked in light saffron syrup while still warm. Thick, chilled rabri adds a creaminess that keeps the dessert balanced. It is a celebratory plate, finished with pistachio and rose.","18488303","Malpua","India","Mild","30 min","35 min","Medium","6","Keep the syrup warm rather than hot so the malpua stays crisp.","Nest one warm malpua beside chilled rabri and scatter pistachio.","Flour, milk, fennel, cardamom, saffron, pistachio"],
    ["Mango Panna Cotta","Silky cream is infused with vanilla and set gently with gelatine, then paired with an Alphonso mango layer. The result is delicate rather than overly sweet, with a clean, cooling finish. Cardamom in the mango brings an Indian accent. It is served chilled, with fruit and mint.","14509267","Mango panna cotta","India / Italy","None","20 min","10 min","Easy","6","Cool the cream before whisking into mango so the layers remain distinct.","Chill upside-down in a coupe and finish with fresh mango.","Cream, yogurt, mango, gelatin, cardamom, vanilla"]
  ];
  const chefRecipes = recipes.map((r, i) => ({
    id: `recipe-${i + 1}`, name: r[0], description: r[1], image: `https://images.pexels.com/photos/${r[2]}/pexels-photo-${r[2]}.jpeg?auto=compress&cs=tinysrgb&w=1200`,
    chef: r[3], origin: r[4], spiceLevel: r[5], prepTime: r[6], cookTime: r[7], difficulty: r[8], servings: r[9],
    tip: r[10], presentation: r[11], ingredients: r[12].split(", ")
  }));

  return { items, chefRecipes };
})();
