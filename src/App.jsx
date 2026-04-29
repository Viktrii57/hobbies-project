import About from "./About/about";
import Hobby from "./components/hobby";
import "./App.css"

function App() {

  return (
    <>

    <About />

    <div className="hobby-container">
        <h2>My 10 hobbies I enjoy, including the top 3:</h2>
      
      <div className="hobbies-wrapper">

      <Hobby name="Reading" index={0} />
      <Hobby name="Swimming" index={1} />
      <Hobby name="Cooking" index={2} />
      <Hobby name="Traveling" index={3} />
      <Hobby name="Photography" index={4} />
      <Hobby name="Gardening" index={5} />
      <Hobby name="Painting" index={6} />
      <Hobby name="Writing" index={7} />
      <Hobby name="Dancing" index={8} />
      <Hobby name="Hiking" index={9} />

      </div>

    </div>
    </>
  );
}

export default App;
