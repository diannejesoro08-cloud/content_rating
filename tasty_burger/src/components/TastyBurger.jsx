import"./TastyBurger.css";

function TastyBurger() {
return (
<div className="tasty-burger">

{/* Header */}
<header className="navbar">
<div className="logo">
<span>🍔</span>

<div>
<h2>TASTY</h2>
<h3>BURGER</h3>
</div>
</div>

<nav>
<a href="#">ABOUT</a>
<a href="#">OUR MENU</a>
<a href="#">SHOP</a>
<a href="#">CONTACT</a>
<span>🛍️</span>
</nav>
</header>

{/* Title */}
<section className="hero">
<h1>OUR CRAZY BURGERS</h1>

<p>
Get ready for a wild ride of flavors! Our crazy burgers are loaded
with juicy patties, bold toppings, and irresistible sauces, all
stacked on a perfectly toasted bun. (Ma. Dianne Jesoro BSIT 3D)
</p>
</section>

{/* Burger Cards */}
<section className="burger-container">

{/* Burger 1 */}
<div className="burger-card">
<img
src="/crispy-chicken.jpg"
alt="Crispy Chicken Burger"
/>

<div className="card-content">
<div className="rating">
★★★★★ <span>♡</span>
</div>

<h2>Crispy Chicken</h2>

<p>
Chicken breast, chilli sauce, tomatoes, pickles, coleslaw
</p>

<button>₱99.15</button>
</div>
</div>

{/* Burger 2 */}
<div className="burger-card">
<img
src="/ultimate-bacon.jpg"
alt="Ultimate Bacon Burger"
/>

<div className="card-content">
<div className="rating">
★★★★☆ <span>♡</span>
</div>

<h2>Ultimate Bacon</h2>

<p>
House patty, cheddar cheese, bacon, onion, mustard
</p>

<button>₱99.32</button>
</div>
</div>

{/* Burger 3 */}
<div className="burger-card">
<img
src="/black-sheep.jpg"
alt="Black Sheep Burger"
/>

<div className="card-content">
<div className="rating">
★★★★☆ <span>♡</span>
</div>

<h2>Black Sheep</h2>

<p>
American cheese, tomato relish, avocado, lettuce, red onion
</p>

<button>₱69.15</button>
</div>
</div>

{/* Burger 4 */}
<div className="burger-card">
<img
src="/vegan-burger.jpg"
alt="Vegan Burger"
/>

<div className="card-content">
<div className="rating">
★★★☆☆ <span>♡</span>
</div>

<h2>Vegan Burger</h2>

<p>
House patty, cheddar cheese, bacon, onion, mustard
</p>

<button>₱99.25</button>
</div>
</div>

</section>

</div>
);
}

export default TastyBurger;
