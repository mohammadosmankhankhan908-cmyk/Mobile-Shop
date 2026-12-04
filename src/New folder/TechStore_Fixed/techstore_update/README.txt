TECHSTORE UPDATE

Included files:
- App.jsx
- App.css

HOW TO APPLY
1. Replace your existing src/App.jsx and src/App.css with these two files.
2. Keep your existing src/data/Products file and its product data unchanged.
3. Create this folder if it does not exist: public/photo/
4. Put your Tech Store logo image inside it and name it: logo.png
   The Navbar will display /photo/logo.png instead of the TechStore text.
5. Run your existing React/Vite project as usual.

PRODUCT PHOTOS
- The code uses product.image or product.img if your existing product objects already have either field.
- If neither field exists, it uses a category-based online photo as a fallback.
- Product data and the existing import path (./data/Products) were not changed.

CART
- Click Cart to open/close the cart panel.
- Each added product appears in the panel with its own Remove button.
- The total is recalculated when a product is removed.

NOTE
The supplied RAR archive contained only App.jsx and App.css, not data/Products or image assets.
