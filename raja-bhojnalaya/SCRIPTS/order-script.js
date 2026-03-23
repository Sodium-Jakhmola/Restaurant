// ORDER PAGE SCRIPT — Variants merged into single cards

const menuItems = [
    // ═══ BREAKFAST ═══
    { id:'bf-1', name:'Tawa Aloo Paratha (2 Pcs)', price:90, category:'Breakfast', desc:'Stuffed aloo paratha, served with curd & pickle.', icon:'fas fa-bread-slice', image:'/photos/Menu/aloo paratha.jpg' },
    { id:'bf-2', name:'Tawa Aloo Pyaz Paratha (2 Pcs)', price:100, category:'Breakfast', desc:'Aloo pyaz paratha, served with curd & pickle.', icon:'fas fa-bread-slice', image:'/photos/Menu/aloo pyaaz paratha.jpg' },
    { id:'bf-3', name:'Tawa Gobhi Paratha (2 Pcs)', price:110, category:'Breakfast', desc:'Gobhi paratha, served with curd & pickle.', icon:'fas fa-bread-slice', image:'/photos/Menu/gobhi paratha.jpg' },
    { id:'bf-4', name:'Tawa Mix Paratha (2 Pcs)', price:110, category:'Breakfast', desc:'Mix paratha, served with curd & pickle.', icon:'fas fa-bread-slice', image:'/photos/Menu/mix paratha.jpg' },
    { id:'bf-5', name:'Tawa Paneer Paratha (2 Pcs)', price:120, category:'Breakfast', desc:'Paneer paratha, served with curd & pickle.', icon:'fas fa-bread-slice', image:'/photos/Menu/paneer paratha.jpg' },
    { id:'bf-6', name:'Lassi (Sweet/Salted)', price:70, category:'Breakfast', desc:'Sweet or salted lassi.', icon:'fas fa-glass-water', image:'/photos/Menu/lassi.jpg' },
    { id:'bf-7', name:'Tea', price:35, category:'Breakfast', desc:'Hot tea.', icon:'fas fa-mug-hot', image:'/photos/Menu/Indian Tea.jpg' },
    { id:'bf-8', name:'Coffee', price:50, category:'Breakfast', desc:'Hot coffee.', icon:'fas fa-mug-hot', image:'/photos/Menu/coffee.jpg' },

    // ═══ COLD BEVERAGES ═══
    { id:'bev-1', name:'Lassi (Sweet/Salted)', price:70, category:'Cold Beverages', desc:'Sweet or salted lassi.', icon:'fas fa-glass-water', image:'/photos/Menu/lassi.jpg' },
    { id:'bev-2', name:'Fresh Lime (Sweet/Salted/Mix)', price:70, category:'Cold Beverages', desc:'Fresh lime drink.', icon:'fas fa-lemon', image:'/photos/Menu/fresh lime.jpg' },
    { id:'bev-3', name:'Pink Lady', price:70, category:'Cold Beverages', desc:'Pink lady fruit drink.', icon:'fas fa-wine-glass', image:'/photos/Menu/pink lady.jpg' },
    { id:'bev-4', name:'Blue Lagoon', price:70, category:'Cold Beverages', desc:'Blue lagoon mocktail.', icon:'fas fa-wine-glass', image:'/photos/Menu/blue lagoon.jpg' },
    { id:'bev-5', name:'Fruit Punch', price:110, category:'Cold Beverages', desc:'Fresh fruit punch.', icon:'fas fa-blender', image:'/photos/Menu/fruit punch.jpg' },
    { id:'bev-6', name:'Iced Tea', price:70, category:'Cold Beverages', desc:'Chilled iced tea.', icon:'fas fa-mug-hot', image:'/photos/Menu/iced tea.jpg' },
    { id:'bev-7', name:'Mojito (Mint/Watermelon/Green Apple)', price:100, category:'Cold Beverages', desc:'Refreshing mojito mocktail.', icon:'fas fa-glass-water', image:'/photos/Menu/mojito.jpg' },
    { id:'bev-8', name:'Cold Coffee', price:110, category:'Cold Beverages', desc:'Cold coffee.', icon:'fas fa-mug-hot', image:'/photos/Menu/cold coffee.jpg' },
    { id:'bev-9', name:'Shakes (Vanilla/Strawberry/Mango)', price:110, category:'Cold Beverages', desc:'Thick milkshake.', icon:'fas fa-blender', image:'/photos/Menu/shakes.jpg' },
    { id:'bev-10', name:'Oreo/Chocolate Shake', price:120, category:'Cold Beverages', desc:'Oreo chocolate shake.', icon:'fas fa-blender', image:'/photos/Menu/oreo shake.jpg' },
    { id:'bev-11', name:'Add Ons: Ice Cream', price:30, category:'Cold Beverages', desc:'Ice cream add on.', icon:'fas fa-ice-cream', image:'/photos/Menu/ice cream.jpg' },
    { id:'bev-12', name:'Cold Drink Can', price:0, category:'Cold Beverages', desc:'At MRP.', icon:'fas fa-bottle-water', image:'/photos/Menu/cold drink cans.jpg' },
    { id:'bev-13', name:'Cold Drink (300 mL)', price:40, category:'Cold Beverages', desc:'Cold drink 300ml.', icon:'fas fa-bottle-water', image:'/photos/Menu/cold drink 300ml.jpg' },

    // ═══ STARTERS — Soups ═══
    { id:'soup-1', name:'Tomato Soup', price:100, category:'Starters', desc:'Classic tomato soup.', icon:'fas fa-bowl-food', image:'/photos/Menu/tomato soup.jpg' },
    { id:'soup-2', name:'Veg Sweet Corn Soup', price:100, category:'Starters', desc:'Sweet corn soup.', icon:'fas fa-bowl-food', image:'/photos/Menu/veg sweet corn soup.jpg' },
    { id:'soup-3', name:'Lemon Coriander Soup', price:110, category:'Starters', desc:'Lemon coriander soup.', icon:'fas fa-bowl-food', image:'/photos/Menu/lemon coriander soup.jpg' },
    { id:'soup-4', name:'Veg Manchow Soup', price:110, category:'Starters', desc:'Veg manchow soup.', icon:'fas fa-bowl-food', image:'/photos/Menu/veg manchow soup.jpg' },
    { id:'soup-5', name:'Veg Hot n Sour Soup', price:110, category:'Starters', desc:'Hot and sour soup.', icon:'fas fa-bowl-food', image:'/photos/Menu/veg hot n sour soup.jpg' },

    // ═══ STARTERS — Veg Tikka/Kebab/Tandoori ═══
    { id:'tikka-1', name:'Hara Bhara Kebab', category:'Starters', desc:'Hara bhara kebab.', icon:'fas fa-fire', image:'/photos/Menu/hara bhara kebab.jpg', variants:[{label:'Half',price:120},{label:'Full',price:210}] },
    { id:'tikka-2', name:'Aloo Corn Tikki', category:'Starters', desc:'Aloo corn tikki.', icon:'fas fa-fire', image:'/photos/Menu/aloo corn tikki.jpg', variants:[{label:'Half',price:120},{label:'Full',price:210}] },
    { id:'tikka-3', name:'Veg Seekh Kebab', price:220, category:'Starters', desc:'Veg seekh kebab.', icon:'fas fa-fire', image:'/photos/Menu/veg seekh kebab.jpg' },
    { id:'tikka-4', name:'Dahi Ke Sholey', price:220, category:'Starters', desc:'Dahi ke sholey.', icon:'fas fa-fire', image:'/photos/Menu/dahi ke sholey.jpg' },
    { id:'tikka-5', name:'Dahi Kebab', category:'Starters', desc:'Dahi kebab.', icon:'fas fa-fire', image:'/photos/Menu/dahi kebab.jpg', variants:[{label:'Half',price:165},{label:'Full',price:230}] },
    { id:'tikka-6', name:'Paneer Tikka', category:'Starters', desc:'Paneer tikka.', icon:'fas fa-fire', image:'/photos/Menu/paneer tikka.jpg', variants:[{label:'Half',price:175},{label:'Full',price:250}] },
    { id:'tikka-7', name:'Achari Paneer Tikka', category:'Starters', desc:'Achari paneer tikka.', icon:'fas fa-fire', image:'/photos/Menu/achari paneer tikka.jpg', variants:[{label:'Half',price:175},{label:'Full',price:250}] },
    { id:'tikka-8', name:'Afghani Paneer Tikka', price:260, category:'Starters', desc:'Afghani paneer tikka.', icon:'fas fa-fire', image:'/photos/Menu/afghani paneer tikka.jpg' },
    { id:'tikka-9', name:'Mushroom Tikka', price:260, category:'Starters', desc:'Mushroom tikka.', icon:'fas fa-fire', image:'/photos/Menu/mushroom tikka.jpg' },

    // ═══ STARTERS — Chaap ═══
    { id:'chaap-1', name:'Tandoori Chaap', price:200, category:'Starters', desc:'Tandoori chaap.', icon:'fas fa-fire', image:'/photos/Menu/tandoori chaap.jpg' },
    { id:'chaap-2', name:'Achari Chaap', price:200, category:'Starters', desc:'Achari chaap.', icon:'fas fa-fire', image:'/photos/Menu/achari chaap.jpg' },
    { id:'chaap-3', name:'Chatpati Chaap', price:200, category:'Starters', desc:'Chatpati chaap.', icon:'fas fa-fire', image:'/photos/Menu/chatpati chaap.jpg' },
    { id:'chaap-4', name:'Afghani Malai Chaap', price:220, category:'Starters', desc:'Afghani malai chaap.', icon:'fas fa-fire', image:'/photos/Menu/afghani malai chaap.jpg' },
    { id:'chaap-5', name:'Pudina Chaap', price:230, category:'Starters', desc:'Pudina chaap.', icon:'fas fa-fire', image:'/photos/Menu/pudina chaap.jpg' },
    { id:'chaap-6', name:'Garlic Chaap', price:230, category:'Starters', desc:'Garlic chaap.', icon:'fas fa-fire', image:'/photos/Menu/garlic chaap.jpg' },

    // ═══ MAIN COURSE — Paneer ═══
    { id:'p-1', name:'Matar Paneer', category:'Main Course', desc:'Classic matar paneer curry.', icon:'fas fa-utensils', image:'/photos/Menu/matar paneer.jpg', variants:[{label:'Half',price:180},{label:'Full',price:265}] },
    { id:'p-2', name:'Palak Paneer', category:'Main Course', desc:'Paneer in spinach gravy.', icon:'fas fa-utensils', image:'/photos/Menu/palak paneer.jpg', variants:[{label:'Half',price:180},{label:'Full',price:265}] },
    { id:'p-3', name:'Shahi Paneer', category:'Main Course', desc:'Rich shahi paneer.', icon:'fas fa-utensils', image:'/photos/Menu/shahi paneer.jpg', variants:[{label:'Half',price:195},{label:'Full',price:275}] },
    { id:'p-4', name:'Kadhai Paneer', category:'Main Course', desc:'Kadhai paneer.', icon:'fas fa-utensils', image:'/photos/Menu/kadhai paneer.jpg', variants:[{label:'Half',price:195},{label:'Full',price:275}] },
    { id:'p-5', name:'Handi Paneer', category:'Main Course', desc:'Handi paneer.', icon:'fas fa-utensils', image:'/photos/Menu/handi paneer.jpg', variants:[{label:'Half',price:195},{label:'Full',price:275}] },
    { id:'p-6', name:'Paneer Butter Masala', category:'Main Course', desc:'Paneer butter masala.', icon:'fas fa-utensils', image:'/photos/Menu/paneer butter masala.jpg', variants:[{label:'Half',price:195},{label:'Full',price:275}] },
    { id:'p-7', name:'Paneer Lababdar', category:'Main Course', desc:'Paneer lababdar.', icon:'fas fa-utensils', image:'/photos/Menu/paneer lababdar.jpg', variants:[{label:'Half',price:195},{label:'Full',price:275}] },
    { id:'p-8', name:'Paneer-Do-Pyaza', category:'Main Course', desc:'Paneer do pyaza.', icon:'fas fa-utensils', image:'/photos/Menu/paneer do pyaza.jpg', variants:[{label:'Half',price:200},{label:'Full',price:285}] },
    { id:'p-9', name:'Paneer Tikka Masala', category:'Main Course', desc:'Paneer tikka masala.', icon:'fas fa-utensils', image:'/photos/Menu/paneer tikka masala.jpg', variants:[{label:'Half',price:200},{label:'Full',price:285}] },
    { id:'p-10', name:'Paneer Methi Malai', category:'Main Course', desc:'Paneer methi malai.', icon:'fas fa-utensils', image:'/photos/Menu/methi matar malai.jpg', variants:[{label:'Half',price:200},{label:'Full',price:285}] },
    { id:'p-11', name:'Paneer Bhurji', price:300, category:'Main Course', desc:'Paneer bhurji.', icon:'fas fa-utensils', image:'/photos/Menu/paneer bhurji.jpg' },

    // ═══ MAIN COURSE — Vegetables ═══
    { id:'v-1', name:'Mix Vegetable', category:'Main Course', desc:'Mix vegetable curry.', icon:'fas fa-seedling', image:'/photos/Menu/mix vegetable.jpg', variants:[{label:'Half',price:155},{label:'Full',price:210}] },
    { id:'v-2', name:'Kadhai Veg', category:'Main Course', desc:'Kadhai veg.', icon:'fas fa-seedling', image:'/photos/Menu/kadhai veg.jpg', variants:[{label:'Half',price:165},{label:'Full',price:220}] },
    { id:'v-3', name:'Mix Veg Kolhpuri', category:'Main Course', desc:'Mix veg kolhpuri.', icon:'fas fa-seedling', image:'/photos/Menu/mix veg kolhapuri.jpg', variants:[{label:'Half',price:165},{label:'Full',price:220}] },
    { id:'v-4', name:'Veg Kofta', category:'Main Course', desc:'Veg kofta.', icon:'fas fa-seedling', image:'/photos/Menu/veg kofta.jpg', variants:[{label:'Half',price:165},{label:'Full',price:220}] },
    { id:'v-5', name:'Palak Corn', category:'Main Course', desc:'Palak corn.', icon:'fas fa-seedling', image:'/photos/Menu/palak corn.jpg', variants:[{label:'Half',price:170},{label:'Full',price:225}] },
    { id:'v-6', name:'Masala Chaap Gravy', category:'Main Course', desc:'Masala chaap gravy.', icon:'fas fa-seedling', image:'/photos/Menu/masala chaap gravy.jpg', variants:[{label:'Half',price:180},{label:'Full',price:245}] },
    { id:'v-7', name:'Kadhai Chaap Gravy', category:'Main Course', desc:'Kadhai chaap gravy.', icon:'fas fa-seedling', image:'/photos/Menu/kadhai chaap gravy.jpg', variants:[{label:'Half',price:180},{label:'Full',price:245}] },
    { id:'v-8', name:'Navratna Korma', category:'Main Course', desc:'Navratna korma.', icon:'fas fa-seedling', image:'/photos/Menu/navratna korma.jpg', variants:[{label:'Half',price:190},{label:'Full',price:265}] },
    { id:'v-9', name:'Mushroom-Do-Pyaza', category:'Main Course', desc:'Mushroom do pyaza.', icon:'fas fa-seedling', image:'/photos/Menu/mushroom do pyaza.jpg', variants:[{label:'Half',price:190},{label:'Full',price:265}] },
    { id:'v-10', name:'Matar Mushroom', category:'Main Course', desc:'Matar mushroom.', icon:'fas fa-seedling', image:'/photos/Menu/matar mushroom.jpg', variants:[{label:'Half',price:190},{label:'Full',price:265}] },
    { id:'v-11', name:'Mushroom Masala', category:'Main Course', desc:'Mushroom masala.', icon:'fas fa-seedling', image:'/photos/Menu/mushroom masala.jpg', variants:[{label:'Half',price:190},{label:'Full',price:265}] },
    { id:'v-12', name:'Methi Matar Malai', category:'Main Course', desc:'Methi matar malai.', icon:'fas fa-seedling', image:'/photos/Menu/methi matar malai.jpg', variants:[{label:'Half',price:190},{label:'Full',price:265}] },
    { id:'v-13', name:'Malai Kofta', category:'Main Course', desc:'Malai kofta.', icon:'fas fa-seedling', image:'/photos/Menu/malai kofta.jpg', variants:[{label:'Half',price:200},{label:'Full',price:275}] },
    { id:'v-14', name:'Jeera Aloo', price:180, category:'Main Course', desc:'Jeera aloo.', icon:'fas fa-seedling', image:'/photos/Menu/jeera aloo.jpg' },
    { id:'v-15', name:'Aloo Gobhi', price:200, category:'Main Course', desc:'Aloo gobhi.', icon:'fas fa-seedling', image:'/photos/Menu/aloo gobhi.jpg' },
    { id:'v-16', name:'Gobhi Masala', price:220, category:'Main Course', desc:'Gobhi masala.', icon:'fas fa-seedling', image:'/photos/Menu/gobhi masa;a.jpg' },
    { id:'v-17', name:'Dum Aloo', price:250, category:'Main Course', desc:'Dum aloo.', icon:'fas fa-seedling', image:'/photos/Menu/dum aloo.jpg' },

    // ═══ MAIN COURSE — Dal ═══
    { id:'d-1', name:'Yellow Dal Tadka', category:'Main Course', desc:'Yellow dal tadka.', icon:'fas fa-seedling', image:'/photos/Menu/yellow dal tadka.jpg', variants:[{label:'Half',price:150},{label:'Full',price:210}] },
    { id:'d-2', name:'Spl. Mix Dal Punjabi', category:'Main Course', desc:'Mix dal punjabi.', icon:'fas fa-seedling', image:'/photos/Menu/spl mix dal punjab.jpg', variants:[{label:'Half',price:185},{label:'Full',price:255}] },
    { id:'d-3', name:'Dal Makhani', category:'Main Course', desc:'Dal makhani.', icon:'fas fa-seedling', image:'/photos/Menu/dal makhani.jpg', variants:[{label:'Half',price:195},{label:'Full',price:265}] },
    { id:'d-4', name:'Chana Masala', category:'Main Course', desc:'Chana masala.', icon:'fas fa-seedling', image:'/photos/Menu/chana masala.jpg', variants:[{label:'Half',price:165},{label:'Full',price:220}] },
    { id:'d-5', name:'Dal Palak', category:'Main Course', desc:'Dal palak.', icon:'fas fa-seedling', image:'/photos/Menu/dal palak.jpg', variants:[{label:'Half',price:165},{label:'Full',price:220}] },

    // ═══ MAIN COURSE — Papad ═══
    { id:'pp-1', name:'Roasted Papad (2 Pcs)', price:40, category:'Main Course', desc:'Roasted papad.', icon:'fas fa-circle', image:'/photos/Menu/roasted papad.jpg' },
    { id:'pp-2', name:'Masala Papad (2 Pcs)', price:80, category:'Main Course', desc:'Masala papad.', icon:'fas fa-circle', image:'/photos/Menu/masala papad.jpg' },

    // ═══ MAIN COURSE — Rice/Pulao/Biryani ═══
    { id:'r-1', name:'Plain Rice', category:'Main Course', desc:'Plain rice.', icon:'fas fa-bowl-rice', image:'/photos/Menu/plain rice.jpg', variants:[{label:'Half',price:105},{label:'Full',price:135}] },
    { id:'r-2', name:'Jeera Rice', category:'Main Course', desc:'Jeera rice.', icon:'fas fa-bowl-rice', image:'/photos/Menu/jeera rice.jpg', variants:[{label:'Half',price:120},{label:'Full',price:150}] },
    { id:'r-3', name:'Matar Pulao', category:'Main Course', desc:'Matar pulao.', icon:'fas fa-bowl-rice', image:'/photos/Menu/matar pulao.jpg', variants:[{label:'Half',price:135},{label:'Full',price:170}] },
    { id:'r-4', name:'Veg Pulao', category:'Main Course', desc:'Veg pulao.', icon:'fas fa-bowl-rice', image:'/photos/Menu/veg pulao.jpg', variants:[{label:'Half',price:150},{label:'Full',price:195}] },
    { id:'r-5', name:'Dum Veg Biryani', category:'Main Course', desc:'Dum veg biryani.', icon:'fas fa-bowl-rice', image:'/photos/Menu/dum veg biryani.jpg', variants:[{label:'Half',price:195},{label:'Full',price:250}] },
    { id:'r-6', name:'Veg Hyderabadi Biryani', category:'Main Course', desc:'Veg hyderabadi biryani.', icon:'fas fa-bowl-rice', image:'/photos/Menu/veg hyderabadi biryani.jpg', variants:[{label:'Half',price:195},{label:'Full',price:250}] },

    // ═══ MAIN COURSE — Roti / Naan ═══
    { id:'rt-1', name:'Tawa Roti', category:'Main Course', desc:'Tawa roti.', icon:'fas fa-bread-slice', image:'/photos/Menu/tawa roti.jpg', variants:[{label:'Plain',price:20},{label:'Butter',price:25}] },
    { id:'rt-2', name:'Tandoori Roti', category:'Main Course', desc:'Tandoori roti.', icon:'fas fa-bread-slice', image:'/photos/Menu/tandoori roti.png', variants:[{label:'Plain',price:20},{label:'Butter',price:25}] },
    { id:'rt-3', name:'Rumali Roti', category:'Main Course', desc:'Rumali roti.', icon:'fas fa-bread-slice', image:'/photos/Menu/rumali roti.jpg', variants:[{label:'Plain',price:20},{label:'Butter',price:25}] },
    { id:'rt-4', name:'Missi Roti', category:'Main Course', desc:'Missi roti.', icon:'fas fa-bread-slice', image:'/photos/Menu/missi roti.jpg', variants:[{label:'Plain',price:45},{label:'Butter',price:50}] },
    { id:'rt-5', name:'Lachcha Paratha', category:'Main Course', desc:'Lachcha paratha.', icon:'fas fa-bread-slice', image:'/photos/Menu/lachcha paratha.jpg', variants:[{label:'Plain',price:50},{label:'Butter',price:55}] },
    { id:'rt-6', name:'Pudina/Mirchi Paratha', category:'Main Course', desc:'Pudina or mirchi paratha.', icon:'fas fa-bread-slice', image:'/photos/Menu/pudina paratha.jpg', variants:[{label:'Plain',price:60},{label:'Butter',price:65}] },
    { id:'rt-7', name:'Tandoori Aloo Paratha', category:'Main Course', desc:'Tandoori aloo paratha.', icon:'fas fa-bread-slice', image:'/photos/Menu/tandoori aloo paratha.jpg', variants:[{label:'Plain',price:60},{label:'Butter',price:65}] },
    { id:'rt-8', name:'Tandoori Aloo Pyaz Paratha', category:'Main Course', desc:'Tandoori aloo pyaz paratha.', icon:'fas fa-bread-slice', image:'/photos/Menu/tandoori aloo pyaz paratha.jpg', variants:[{label:'Plain',price:65},{label:'Butter',price:70}] },
    { id:'rt-9', name:'Tandoori Mix Stuff Paratha', category:'Main Course', desc:'Tandoori mix stuff paratha.', icon:'fas fa-bread-slice', image:'/photos/Menu/tandoori mix paratha.jpg', variants:[{label:'Plain',price:70},{label:'Butter',price:75}] },
    { id:'rt-10', name:'Tandoori Paneer Paratha', category:'Main Course', desc:'Tandoori paneer paratha.', icon:'fas fa-bread-slice', image:'/photos/Menu/tandoori paneer paratha.jpg', variants:[{label:'Plain',price:75},{label:'Butter',price:80}] },
    { id:'rt-11', name:'Naan', category:'Main Course', desc:'Naan.', icon:'fas fa-bread-slice', image:'/photos/Menu/naan.jpg', variants:[{label:'Plain',price:45},{label:'Butter',price:50}] },
    { id:'rt-12', name:'Aloo Naan', category:'Main Course', desc:'Aloo naan.', icon:'fas fa-bread-slice', image:'/photos/Menu/aloo naan.jpg', variants:[{label:'Plain',price:55},{label:'Butter',price:60}] },
    { id:'rt-13', name:'Garlic Naan', category:'Main Course', desc:'Garlic naan.', icon:'fas fa-bread-slice', image:'/photos/Menu/garlic naan.jpg', variants:[{label:'Plain',price:60},{label:'Butter',price:65}] },
    { id:'rt-14', name:'Mix Stuff Naan', category:'Main Course', desc:'Mix stuff naan.', icon:'fas fa-bread-slice', image:'/photos/Menu/mix stuff naan.jpg', variants:[{label:'Plain',price:70},{label:'Butter',price:75}] },
    { id:'rt-15', name:'Paneer Naan', category:'Main Course', desc:'Paneer naan.', icon:'fas fa-bread-slice', image:'/photos/Menu/paneer naan.jpg', variants:[{label:'Plain',price:80},{label:'Butter',price:85}] },

    // ═══ MAIN COURSE — Raita/Salad ═══
    { id:'ra-1', name:'Green Salad', price:100, category:'Main Course', desc:'Fresh green salad.', icon:'fas fa-leaf', image:'/photos/Menu/green salad.jpg' },
    { id:'ra-2', name:'Onion Salad', price:75, category:'Main Course', desc:'Onion salad.', icon:'fas fa-leaf', image:'/photos/Menu/onion salad.jpg' },
    { id:'ra-3', name:'Boondi Raita', price:100, category:'Main Course', desc:'Boondi raita.', icon:'fas fa-bowl-food', image:'/photos/Menu/boondi raita.jpg' },
    { id:'ra-4', name:'Mix Veg Raita', price:110, category:'Main Course', desc:'Mix veg raita.', icon:'fas fa-bowl-food', image:'/photos/Menu/mix veg raita.jpg' },
    { id:'ra-5', name:'Pineapple Raita', price:120, category:'Main Course', desc:'Pineapple raita.', icon:'fas fa-bowl-food', image:'/photos/Menu/pineapple raita.jpg' },
    { id:'ra-6', name:'Plain Curd', price:90, category:'Main Course', desc:'Plain curd.', icon:'fas fa-bowl-food', image:'/photos/Menu/plain curd.jpg' },

    // ═══ SOUTH INDIAN ═══
    { id:'si-1', name:'Idli Sambhar', price:110, category:'South Indian', desc:'Idli with sambhar.', icon:'fas fa-plate-wheat', image:'/photos/Menu/idli sambhar.jpg' },
    { id:'si-2', name:'Medu Vada Sambhar', price:135, category:'South Indian', desc:'Medu vada with sambhar.', icon:'fas fa-plate-wheat', image:'/photos/Menu/medu vada sambhar.jpg' },
    { id:'si-3', name:'Onion Uttapam', price:140, category:'South Indian', desc:'Onion uttapam.', icon:'fas fa-plate-wheat', image:'/photos/Menu/onion uttapam.jpg' },
    { id:'si-4', name:'Mix Uttapam', price:150, category:'South Indian', desc:'Mix uttapam.', icon:'fas fa-plate-wheat', image:'/photos/Menu/mix uttapam.jpg' },
    { id:'si-5', name:'Plain Dosa', price:120, category:'South Indian', desc:'Plain dosa.', icon:'fas fa-plate-wheat', image:'/photos/Menu/plain dosa.jpg' },
    { id:'si-6', name:'Masala Dosa', price:140, category:'South Indian', desc:'Masala dosa.', icon:'fas fa-plate-wheat', image:'/photos/Menu/masala dosa.jpg' },
    { id:'si-7', name:'Onion Masala Dosa', price:150, category:'South Indian', desc:'Onion masala dosa.', icon:'fas fa-plate-wheat', image:'/photos/Menu/onion masala dosa.jpg' },
    { id:'si-8', name:'Paneer Masala Dosa', price:160, category:'South Indian', desc:'Paneer masala dosa.', icon:'fas fa-plate-wheat', image:'/photos/Menu/paneer masala dosa.jpg' },
    { id:'si-9', name:'Rava Plain Dosa', price:150, category:'South Indian', desc:'Rava plain dosa.', icon:'fas fa-plate-wheat', image:'/photos/Menu/rava plain dosa.jpg' },
    { id:'si-10', name:'Rava Masala Dosa', price:170, category:'South Indian', desc:'Rava masala dosa.', icon:'fas fa-plate-wheat', image:'/photos/Menu/rava masala dosa.jpg' },
    { id:'si-11', name:'Rava Onion Masala Dosa', price:175, category:'South Indian', desc:'Rava onion masala dosa.', icon:'fas fa-plate-wheat', image:'/photos/Menu/rava onion masala dosa.jpg' },
    { id:'si-12', name:'Mysore Masala Dosa', price:175, category:'South Indian', desc:'Mysore masala dosa.', icon:'fas fa-plate-wheat', image:'/photos/Menu/mysore masala dosa.jpg' },

    // ═══ CHINESE TEMPTATION — Vegetables ═══
    { id:'ch-1', name:'French Fries', category:'Chinese', desc:'Crispy french fries.', icon:'fas fa-fire', image:'/photos/Menu/french fries.jpg', variants:[{label:'Half',price:90},{label:'Full',price:150}] },
    { id:'ch-2', name:'Spring Roll', price:160, category:'Chinese', desc:'Crispy spring roll.', icon:'fas fa-fire', image:'/photos/Menu/spring roll.jpg' },
    { id:'ch-3', name:'Chilli Potato', category:'Chinese', desc:'Chilli potato.', icon:'fas fa-fire', image:'/photos/Menu/chilli potato.jpg', variants:[{label:'Half',price:110},{label:'Full',price:160}] },
    { id:'ch-4', name:'Honey Chilli Potato', category:'Chinese', desc:'Honey chilli potato.', icon:'fas fa-fire', image:'/photos/Menu/honey chilli potato.jpg', variants:[{label:'Half',price:130},{label:'Full',price:180}] },
    { id:'ch-5', name:'Veg Noodles', category:'Chinese', desc:'Veg noodles.', icon:'fas fa-bowl-food', image:'/photos/Menu/veg noodles.jpg', variants:[{label:'Half',price:110},{label:'Full',price:150}] },
    { id:'ch-6', name:'Hakka Noodles', category:'Chinese', desc:'Hakka noodles.', icon:'fas fa-bowl-food', image:'/photos/Menu/hakka noodles.jpg', variants:[{label:'Half',price:130},{label:'Full',price:170}] },
    { id:'ch-7', name:'Singapore Noodles', category:'Chinese', desc:'Singapore noodles.', icon:'fas fa-bowl-food', image:'/photos/Menu/singapore noodles.jpg', variants:[{label:'Half',price:140},{label:'Full',price:180}] },
    { id:'ch-8', name:'Chilli Garlic Noodles', category:'Chinese', desc:'Chilli garlic noodles.', icon:'fas fa-bowl-food', image:'/photos/Menu/chilli garlic noodles.jpg', variants:[{label:'Half',price:140},{label:'Full',price:180}] },
    { id:'ch-9', name:'Fried Rice', category:'Chinese', desc:'Fried rice.', icon:'fas fa-bowl-rice', image:'/photos/Menu/fried rice.jpg', variants:[{label:'Half',price:145},{label:'Full',price:190}] },
    { id:'ch-10', name:'Chilli Garlic Fried Rice', category:'Chinese', desc:'Chilli garlic fried rice.', icon:'fas fa-bowl-rice', image:'/photos/Menu/chilli garlic fried rice.jpg', variants:[{label:'Half',price:160},{label:'Full',price:210}] },
    { id:'ch-11', name:'Manchurian Dry', category:'Chinese', desc:'Manchurian dry.', icon:'fas fa-fire', image:'/photos/Menu/manchurian dry.jpg', variants:[{label:'Half',price:145},{label:'Full',price:195}] },
    { id:'ch-12', name:'Manchurian Gravy', category:'Chinese', desc:'Manchurian gravy.', icon:'fas fa-fire', image:'/photos/Menu/manchurian gravy.jpg', variants:[{label:'Half',price:160},{label:'Full',price:220}] },
    { id:'ch-13', name:'Gobhi Manchurian Dry', category:'Chinese', desc:'Gobhi manchurian dry.', icon:'fas fa-fire', image:'/photos/Menu/gobhi manchurian dry.jpg', variants:[{label:'Half',price:135},{label:'Full',price:185}] },
    { id:'ch-14', name:'Gobhi Manchurian Gravy', category:'Chinese', desc:'Gobhi manchurian gravy.', icon:'fas fa-fire', image:'/photos/Menu/gobhi manchurian gravy.jpg', variants:[{label:'Half',price:150},{label:'Full',price:200}] },
    { id:'ch-15', name:'Chilli Mushroom Dry', category:'Chinese', desc:'Chilli mushroom dry.', icon:'fas fa-fire', image:'/photos/Menu/chilli mushroom dry.jpg', variants:[{label:'Half',price:165},{label:'Full',price:210}] },
    { id:'ch-16', name:'Chilli Mushroom Gravy', category:'Chinese', desc:'Chilli mushroom gravy.', icon:'fas fa-fire', image:'/photos/Menu/chilli gravy mushroom.jpg', variants:[{label:'Half',price:175},{label:'Full',price:220}] },
    { id:'ch-17', name:'Chilly Chaap', price:200, category:'Chinese', desc:'Chilly chaap.', icon:'fas fa-fire', image:'/photos/Menu/chilly chaap.jpg' },
    { id:'ch-18', name:'Crispy Veg', category:'Chinese', desc:'Crispy veg.', icon:'fas fa-fire', image:'/photos/Menu/crispy veg.jpeg', variants:[{label:'Half',price:130},{label:'Full',price:200}] },
    { id:'ch-19', name:'Crispy Corn', category:'Chinese', desc:'Crispy corn.', icon:'fas fa-fire', image:'/photos/Menu/crispy corn.jpg', variants:[{label:'Half',price:150},{label:'Full',price:210}] },
    { id:'ch-20', name:'Paneer 65', category:'Chinese', desc:'Paneer 65.', icon:'fas fa-fire', image:'/photos/Menu/paneer 65.jpg', variants:[{label:'Half',price:160},{label:'Full',price:220}] },
    { id:'ch-21', name:'Chilli Paneer Dry', category:'Chinese', desc:'Chilli paneer dry.', icon:'fas fa-fire', image:'/photos/Menu/chilli paneer dry.jpg', variants:[{label:'Half',price:160},{label:'Full',price:220}] },
    { id:'ch-22', name:'Chilli Paneer Gravy', category:'Chinese', desc:'Chilli paneer gravy.', icon:'fas fa-fire', image:'/photos/Menu/chilli paneer gravy.jpg', variants:[{label:'Half',price:170},{label:'Full',price:240}] },

    // ═══ CHINESE TEMPTATION — Momos ═══
    { id:'mo-1', name:'Steamed Momos', category:'Chinese', desc:'Steamed momos.', icon:'fas fa-bowl-food', image:'/photos/Menu/steamed momos.jpg', variants:[{label:'Veg',price:90},{label:'Paneer',price:110}] },
    { id:'mo-2', name:'Fried Momos', category:'Chinese', desc:'Fried momos.', icon:'fas fa-bowl-food', image:'/photos/Menu/fried momos.jpg', variants:[{label:'Veg',price:100},{label:'Paneer',price:120}] },
    { id:'mo-3', name:'Kurkure Momos', category:'Chinese', desc:'Kurkure momos.', icon:'fas fa-bowl-food', image:'/photos/Menu/kurkure momos.jpg', variants:[{label:'Veg',price:120},{label:'Paneer',price:140}] },
    { id:'mo-4', name:'Chilli Momos', category:'Chinese', desc:'Chilli momos.', icon:'fas fa-bowl-food', image:'/photos/Menu/chilli momos.jpg', variants:[{label:'Veg',price:140},{label:'Paneer',price:160}] },
    { id:'mo-5', name:'Tandoori Momos', category:'Chinese', desc:'Tandoori momos.', icon:'fas fa-bowl-food', image:'/photos/Menu/tandoori momos.jpg', variants:[{label:'Veg',price:140},{label:'Paneer',price:160}] },
    { id:'mo-6', name:'Malai Momos', category:'Chinese', desc:'Malai momos.', icon:'fas fa-bowl-food', image:'/photos/Menu/malai momos.jpg', variants:[{label:'Veg',price:150},{label:'Paneer',price:170}] },

    // ═══ MINI MEALS & ROLLS ═══
    { id:'mini-1', name:'Chhole Bhature', price:120, category:'Mini Meals', desc:'Chhole bhature.', icon:'fas fa-burger', image:'/photos/Menu/chhole bhature.jpg' },
    { id:'mini-2', name:'Veg Roll', price:100, category:'Mini Meals', desc:'Veg roll.', icon:'fas fa-burger', image:'/photos/Menu/veg roll.jpg' },
    { id:'mini-3', name:'Chaap Roll', price:120, category:'Mini Meals', desc:'Chaap roll.', icon:'fas fa-burger', image:'/photos/Menu/chaap roll.jpg' },
    { id:'mini-4', name:'Paneer Roll', price:140, category:'Mini Meals', desc:'Paneer roll.', icon:'fas fa-burger', image:'/photos/Menu/paneer roll.jpg' },

    // ═══ DESSERTS ═══
    { id:'des-1', name:'Gulab Jamun (1 Pc)', price:30, category:'Desserts', desc:'Gulab jamun.', icon:'fas fa-ice-cream', image:'/photos/Menu/gulab jamun.jpg' },
    { id:'des-2', name:'Ice Cream', price:45, category:'Desserts', desc:'Ice cream.', icon:'fas fa-ice-cream', image:'/photos/Menu/ice cream.jpg' },

    // ═══ COMBOS & PLATTERS ═══
    { id:'combo-1', name:'Chinese Meal Combo', price:350, category:'Combos', desc:'Veg Manchurian Gravy + Chilly Potato + Veg Fried Rice + Veg Noodles', icon:'fas fa-box', image:'/photos/Menu/chinese meal combo.jpg' },
    { id:'combo-2', name:'Chinese Starter Combo', price:300, category:'Combos', desc:'Veg Spring Roll + Honey Chilli Potato + Chilli Mushroom Dry', icon:'fas fa-box', image:'/photos/Menu/chinese starter combo.jpg' },
    { id:'combo-3', name:'Tandoori Family Platter', price:400, category:'Combos', desc:'Afghani Malai Chaap + Paneer Tikka + Seekh Kebab + Mushroom Tikka + Dahi Kebab', icon:'fas fa-box', image:'/photos/Menu/tandoori family platter.jpg' },
    { id:'combo-4', name:'South India Platter', price:400, category:'Combos', desc:'Masala Dosa + Idli 2 Pcs + Mix Uttapam + Gulab Jamun 1 Pc', icon:'fas fa-box', image:'/photos/Menu/south indian platter.jpg' },

    // ═══ THALIS ═══
    { id:'thali-1', name:'Special Thali', price:300, category:'Thalis', desc:'Dal Makhani + Shahi Paneer + Mixed Veg + Veg Pulao + 1 Lachcha Paratha + 1 Naan + Raita + Salad + Gulab Jamun', icon:'fas fa-crown' },
    { id:'thali-2', name:'Mini Thali', price:230, category:'Thalis', desc:'Dal Makhani + Paneer + Rice + Salad + Papad + Pickle + 2 Tandoori Roti', icon:'fas fa-crown' },
    { id:'thali-3', name:'Ghar Ki Thali', price:200, category:'Thalis', desc:'Yellow Dal Tadka + Mixed Veg + Rice + Papad + Pickle + 2 Tandoori Roti', icon:'fas fa-crown' },
];

// Category icons & display order
const catIcons = {
    'Breakfast':      { icon:'fas fa-bread-slice', bg:'saffron-bg' },
    'Cold Beverages': { icon:'fas fa-glass-water', bg:'teal-bg' },
    'Starters':       { icon:'fas fa-fire', bg:'maroon-bg' },
    'Main Course':    { icon:'fas fa-utensils', bg:'' },
    'South Indian':   { icon:'fas fa-plate-wheat', bg:'green-bg' },
    'Chinese':        { icon:'fas fa-bowl-food', bg:'teal-bg' },
    'Mini Meals':     { icon:'fas fa-burger', bg:'wine-bg' },
    'Desserts':       { icon:'fas fa-ice-cream', bg:'wine-bg' },
    'Combos':         { icon:'fas fa-box', bg:'saffron-bg' },
    'Thalis':         { icon:'fas fa-crown', bg:'saffron-bg' }
};

const categoryOrder = ['Breakfast','Cold Beverages','Starters','Main Course','South Indian','Chinese','Mini Meals','Desserts','Combos','Thalis'];

let cart = JSON.parse(localStorage.getItem('rvb_cart')) || [];
let selectedItem   = null;
let selectedVariant = null;
let selectedQty    = 1;

function saveCart() {
    localStorage.setItem('rvb_cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cartUpdated'));
}

/* ── Build one item card ── */
function buildCard(item, ci) {
    const hasVariants = item.variants && item.variants.length > 0;
    const startPrice  = hasVariants ? item.variants[0].price : item.price;
    const priceDisplay = startPrice > 0 ? '&#8377;' + startPrice : 'MRP';

    const variantHtml = hasVariants ? `
        <div class="variant-row">
            <select class="variant-select" id="vs-${item.id}" onchange="onVariantChange('${item.id}')">
                ${item.variants.map((v, i) => `<option value="${i}">${v.label} &mdash; &#8377;${v.price}</option>`).join('')}
            </select>
        </div>` : '';

    const imgHtml = item.image
        ? `<img src="${item.image}" alt="${item.name}" loading="lazy" style="width:100%;height:100%;object-fit:cover;border-radius:12px;">`
        : `<div class="img-placeholder ${ci.bg}"><i class="${ci.icon}" style="font-size:1.3rem;opacity:0.35;"></i></div>`;

    return `
    <div class="menu-item-card" data-id="${item.id}">
        <div class="menu-item-img">
            ${imgHtml}
        </div>
        <div class="menu-item-details">
            <div>
                <div class="veg-badge">&#129002; Veg</div>
                <h3>${item.name}</h3>
                <p>${item.desc}</p>
            </div>
            ${variantHtml}
            <div class="menu-item-footer">
                <span class="item-price" id="price-${item.id}">${priceDisplay}</span>
                <button class="add-to-cart-btn" onclick="openQtyModal('${item.id}')" title="Add to cart">
                    <i class="fas fa-plus"></i>
                </button>
            </div>
        </div>
    </div>`;
}

/* ── Update price label when dropdown changes ── */
function onVariantChange(itemId) {
    const item = menuItems.find(i => i.id === itemId);
    if (!item || !item.variants) return;
    const sel = document.getElementById('vs-' + itemId);
    if (!sel) return;
    const v = item.variants[parseInt(sel.value)];
    const el = document.getElementById('price-' + itemId);
    if (el) el.textContent = '\u20B9' + v.price;
}

/* ── Render menu ── */
function renderMenu(filter) {
    const container = document.getElementById('menu-container');
    if (!container) return;

    const filtered   = filter === 'all' ? menuItems : menuItems.filter(i => i.category === filter);
    const catSet     = [...new Set(filtered.map(i => i.category))];
    const categories = categoryOrder.filter(c => catSet.includes(c));

    container.innerHTML = categories.map(cat => {
        const items = filtered.filter(i => i.category === cat);
        const ci    = catIcons[cat] || { icon:'fas fa-utensils', bg:'' };
        return `
        <div class="menu-section-block" id="sec-${cat.replace(/[^a-z]/gi,'').toLowerCase()}">
            <div class="menu-section-heading">
                <div class="section-icon"><i class="${ci.icon}"></i></div>
                <h2>${cat}</h2>
                <span class="item-count">${items.length} items</span>
            </div>
            <div class="menu-items-grid">
                ${items.map(item => buildCard(item, ci)).join('')}
            </div>
        </div>`;
    }).join('');
}

/* ── Category tabs ── */
function initCategoryTabs() {
    document.querySelectorAll('.cat-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderMenu(tab.dataset.cat);
        });
    });
}

/* ── Search ── */
function initSearch() {
    const inp = document.getElementById('search-input');
    if (!inp) return;
    inp.addEventListener('input', () => {
        const q = inp.value.trim().toLowerCase();
        if (!q) { renderMenu('all'); return; }
        const filtered = menuItems.filter(i =>
            i.name.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q)
        );
        renderFilteredSearch(filtered);
    });
}

function renderFilteredSearch(items) {
    const container = document.getElementById('menu-container');
    if (!container) return;
    if (!items.length) {
        container.innerHTML = `<div style="text-align:center;padding:80px 20px;color:var(--text-muted);"><i class="fas fa-search" style="font-size:2rem;margin-bottom:12px;display:block;opacity:0.3;"></i><p>No dishes found</p></div>`;
        return;
    }
    container.innerHTML = `
    <div class="menu-section-block">
        <div class="menu-section-heading">
            <div class="section-icon"><i class="fas fa-search"></i></div>
            <h2>Search Results</h2>
            <span class="item-count">${items.length} items</span>
        </div>
        <div class="menu-items-grid">
            ${items.map(item => {
                const ci = catIcons[item.category] || { icon:'fas fa-utensils', bg:'' };
                return buildCard(item, ci);
            }).join('')}
        </div>
    </div>`;
}

/* ── Quantity Modal ── */
function openQtyModal(itemId) {
    selectedItem = menuItems.find(i => i.id === itemId);
    if (!selectedItem) return;
    selectedQty = 1;

    // Read selected variant from dropdown
    if (selectedItem.variants) {
        const sel = document.getElementById('vs-' + itemId);
        const idx = sel ? parseInt(sel.value) : 0;
        selectedVariant = selectedItem.variants[idx];
    } else {
        selectedVariant = null;
    }

    const displayName  = selectedItem.name + (selectedVariant ? ' (' + selectedVariant.label + ')' : '');
    document.getElementById('modal-dish-name').textContent = displayName;
    document.getElementById('modal-dish-desc').textContent = selectedItem.desc;
    updateQtyDisplay();
    document.getElementById('qty-modal').classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeQtyModal() {
    document.getElementById('qty-modal').classList.remove('open');
    document.body.style.overflow = '';
    selectedItem    = null;
    selectedVariant = null;
    selectedQty     = 1;
}

function updateQtyDisplay() {
    const price = selectedVariant ? selectedVariant.price : (selectedItem ? selectedItem.price : 0);
    document.getElementById('qty-val').textContent = selectedQty;
    document.getElementById('qty-total-price').textContent = '\u20B9' + (price * selectedQty);
}

function addToCartFromModal() {
    if (!selectedItem) return;
    const cartId   = selectedItem.id + (selectedVariant ? '-' + selectedVariant.label : '');
    const cartName = selectedItem.name + (selectedVariant ? ' (' + selectedVariant.label + ')' : '');
    const cartPrice = selectedVariant ? selectedVariant.price : selectedItem.price;

    const existing = cart.find(i => i.id === cartId);
    if (existing) {
        existing.quantity += selectedQty;
    } else {
        cart.push({ id: cartId, name: cartName, price: cartPrice, category: selectedItem.category, quantity: selectedQty, icon: selectedItem.icon });
    }
    saveCart();
    closeQtyModal();
    if (typeof showToast === 'function') showToast(cartName + ' added to cart!');
    updateCartCount();
}

function updateCartCount() {
    const total  = cart.reduce((s, i) => s + (parseFloat(i.quantity) || 0), 0);
    const badge  = document.getElementById('cart-count');
    const fbadge = document.getElementById('float-badge');
    const infoBar = document.getElementById('cart-info-bar');
    if (badge)   { badge.textContent = total; badge.style.display = total > 0 ? 'flex' : 'none'; }
    if (fbadge)  { fbadge.textContent = total; fbadge.style.display = total > 0 ? 'flex' : 'none'; }
    if (infoBar) infoBar.textContent = total + ' item' + (total !== 1 ? 's' : '') + ' in cart';
}

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
    renderMenu('all');
    initCategoryTabs();
    initSearch();
    updateCartCount();

    const modal = document.getElementById('qty-modal');
    document.getElementById('modal-close')?.addEventListener('click', closeQtyModal);
    modal?.addEventListener('click', e => { if (e.target === modal) closeQtyModal(); });
    document.getElementById('qty-minus')?.addEventListener('click', () => { if (selectedQty > 1) { selectedQty--; updateQtyDisplay(); } });
    document.getElementById('qty-plus')?.addEventListener('click',  () => { if (selectedQty < 99) { selectedQty++; updateQtyDisplay(); } });
    document.getElementById('confirm-add')?.addEventListener('click', addToCartFromModal);
});

window.openQtyModal  = openQtyModal;
window.onVariantChange = onVariantChange;
window.filterOrders  = function(f) {};
