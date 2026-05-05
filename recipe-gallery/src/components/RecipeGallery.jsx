// The component imports the data and uses the .map() function
//The .map() method transforms each js object into a JSX "card"
//The key prop is applied to the outermost element of the map (recipe.id) to help react's reconciliation process
//Nested Mapping over the ingredients array inside each recipe occurs to create a sub list

//When RecipeGallery.jsx loads, it pulls the recipes array into memory. 
// Because this happens at the top of the file, the data is available immediately.
import { recipes } from '../recipes'; // Importing the static data

function RecipeGallery() {
  return (
    <div className="recipe-container" style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
      {recipes.map((recipe) => (
        /* The unique key goes here on the outermost element of the map */
        <div key={recipe.id} className="recipe-card" style={cardStyle}>
          <img 
            src={recipe.image} 
            alt={recipe.title} 
            style={{ width: '100%', borderRadius: '8px' }} 
          />
          <h3>{recipe.title}</h3>
          
          <p><strong>Ingredients:</strong></p>
          <ul>
            {/* Nested mapping for the ingredients array */}
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

// Simple inline styles for the "Card" look
const cardStyle = {
  border: '1px solid #ddd',
  borderRadius: '12px',
  padding: '16px',
  width: '250px',
  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
};

export default RecipeGallery;