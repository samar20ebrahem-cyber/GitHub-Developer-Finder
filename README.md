A modern, responsive web application built using Vanilla JavaScript, CSS3, and HTML5. It allows users to search for any GitHub developer and instantly retrieve their profile details, bio, and repository statistics in real-time.

 Key Features:
Real-time Data Fetching: Leverages the GitHub REST API using modern asynchronous JavaScript to fetch live user data.

Smart User Experience (UX): The profile card remains completely hidden upon initial load and dynamically triggers to appear only after a successful search.

Robust Error Handling: Integrated check for 404 Not Found responses; alerts the user with a clean notification if the username does not exist.

Modern Glowing Dark Theme: Designed with a sleek black and neon blue color palette, optimized for readability and developer aesthetics.

Intelligent Fallback Values: Safe-guarded UI components that automatically provide alternative text (e.g., displaying the login handle if the real name is missing, or a default message if the bio is empty).
Tech Stack:
HTML5: Semantic structure for the layout, search input, and profile components.

CSS3: Custom styling, flexing, neon effects, and responsive design layouts.

JavaScript (ES6+): * Async / Await & Fetch API for asynchronous server communication.

DOM Manipulation to dynamically update user stats and avatar images.

Event Listeners to capture submissions and prevent default page reloads.
