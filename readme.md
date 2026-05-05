Reformatted Recipe Gallery project, adding state hooks

Ceated Gallery.jsx file in existing src folder

Added some photos of delicious recipes along with their names (it doesn't explain how to make it, just shows a picture)
Created an export for the Gallery.jsx so it can be imported on App.jsx





OLDE:
A recipe Gallery that uses react to display a curated list of recipes which focuses on rendering static data.

TO start ran 

npm create vite@latest recipe-gallery -- --template react 

cd recipe-gallery

Start your development server with npm run dev. 


The RecipeGallery.jsx component is responsible for rendering the gallery of recipes.

Created components folder inside the src folder.
created RecipeGallery.jsx inside the components folder.

Created recipes.js inside the src folder.
exporting the recipes.js array via export

recipes.js is treated as the single source of truth

Keeping RecipeGallery separate allows for component resuabil;ity and frees the concerns over affecting the app logic by accident.

The data is statically rendered and doesn't change during the app lifecycle.
t’s considered static because the Data Source is a hard-coded file (recipes.js) within your project.

tatic Rendering (specifically rendering static data within a component) is the "low-maintenance" way to build. It is best used for content that is authoritative, curated, and doesn't change based on who is looking at it it's best for about me sections and mission statement pages