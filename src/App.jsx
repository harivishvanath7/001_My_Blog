import Card from "./components/Card";

import laptop from "./assets/laptop.png";
import wealth from "./assets/wealth.png";
import fitness from "./assets/fitness.png";

export default function App() {
  return (
    <>
      <h1>My Blog Website</h1>
      <div className="card-container">
        <Card 
          name="Tech" 
          para="Exploring the future of innovation, one breakthrough at a time. Stay ahead with insights that power tomorrow."
          img={laptop}
        />
        <Card 
          name="Finance" 
          para="Smart money moves made simple. Learn, invest, and grow your wealth with confidence."
          img={wealth}
        />
        <Card 
          name="Fitness" 
          para="Stronger every day, inside and out. Your journey to a healthier, fitter you starts here."
          img={fitness}
        />
      </div>
    </>
  );
}