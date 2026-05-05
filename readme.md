Reformatted my existing Recipe Gallery project, adding more complex state hooks and enhancements to the UI

Ceated Gallery.jsx file in existing src folder

Added some photos of delicious recipes along with their names (it doesn't explain how to make it, just shows a picture)
Created an export for the Gallery.jsx so it can be imported on App.jsx

Adding a previous and next button to toggle between images and their respective descriptions

To get gallery working, connected state (i.e.: count) to the images array (before it was just a basic counter)

Renamed count and setCount to index and setIndex (naming conventions are important!)

Still using useState(0)

Using Event handlers to cycle through images and a modulo operator to allow the gallery to loop

Defined the nextImage and prevImage functions and created a currentItem function

Created a display container for the images and sized it right

The % (modulo operator) functions as a boundary/barrier to prevent navigation beyond the first or the last image

Main tests involve:
1) Image displaying upon load'
2) Previous button working as expected (pretty self explanatory there)
3) Next button working as expected (again, same)

Edge cases:
1) Ensuring the index resets to 0 smoothly and as intended via next button
2) Ensuring the index resets to 0 smoothly and as intended via next button
3) Passing an empty data array to the component and getting a graceful response (not an ugly error)


--------
TO start ran 

npm create vite@latest recipe-gallery -- --template react 

cd recipe-gallery

Start your development server with npm run dev. 

---------


Initial project work:
-----------------------------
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