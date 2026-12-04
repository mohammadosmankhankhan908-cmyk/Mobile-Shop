TECHSTORE - OOP EDITION

Files:
- App.jsx: React UI + OOP classes
- App.css: original project styling (unchanged)
- README.txt: setup and OOP explanation

HOW TO APPLY
1. Extract this ZIP.
2. Replace your existing src/App.jsx with the included App.jsx.
3. Replace your existing src/App.css with the included App.css (it is the same styling as before).
4. Keep your existing src/data/Products file and product data unchanged.
5. Keep the logo at public/photo/logo.png.
6. Start your Vite project as usual.

IMPORTANT DATA REQUIREMENTS
Each product should have:
- id
- name
- category
- price
- description (optional)
- image or img (optional)

Supported categories:
Mobile, Laptop, Computer, Headphones.
Other categories are handled by OtherProduct.

OOP CONCEPTS IMPLEMENTED

1. Encapsulation
   Product data is stored in private fields (#id, #name, #category, #price,
   #description, #image). ShoppingCart stores its items in private #items.
   Public getters provide controlled access.

2. Abstraction
   Product is an abstract-style base class. It cannot be instantiated directly.
   Child classes must implement getProductType(). JavaScript does not have
   a native abstract class keyword, so this behavior is enforced in code.

3. Inheritance
   MobileProduct, LaptopProduct, ComputerProduct, HeadphonesProduct and
   OtherProduct extend Product and inherit its shared properties and methods.

4. Polymorphism
   Each child class overrides getProductType(). The UI calls
   product.getProductType() without needing to know the exact child class.

ADDITIONAL OOP DESIGN
- Constructor: initializes each object.
- Getters: read private properties.
- Method overriding: child classes redefine getProductType().
- Static method: ProductFactory.create() selects a product subclass.
- Factory pattern: centralizes object creation.
- Composition: ShoppingCart contains product objects.
- Immutable state updates: add() and remove() return new ShoppingCart objects,
  which works cleanly with React state.

NOTE
The supplied project archive did not include data/Products or image assets.
They are intentionally not replaced. The existing CSS and visual layout are
preserved; only the React logic now uses OOP classes.
