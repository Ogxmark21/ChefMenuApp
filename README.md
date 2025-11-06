Updates Made Since Part 2
1. New Features Added

Average Price Display: The average cost of every menu item, broken down by course (e.g., Starters, Mains, Desserts), is now shown on the Home Screen.
 -Purpose: Assists the chef in observing general patterns in pricing and menu balance.

 Add Menu Screen (New Page): To add and remove menu items, a separate screen was created.
 -Goal: By isolating menu management from menu reading, it improves user flow.
 -Functionality

 Add additional dishes with their names, descriptions, courses, and prices.

 Take the current dishes from the list.

 Filter Screen (New Page): Users can now filter menu items by course (e.g., display only "Starters" or "Mains").
 -Purpose: Makes it simple for chefs or guests to peruse food by category.

Menu Items Stored in Array: React's useState hook is now used to store menu items in an array.  -Goal: Makes data administration simpler and makes it simple to show, update, and remove dishes.

 2. Enhancements to the Interface and Navigation

 React Navigation is included to navigate between:

 The Home Screen

 Include a Menu Screen

 Screen Filter

 For simpler navigation, the button layout and style have been updated.

 Text formatting for dish listings and average prices has been improved.

 3. Refactoring Code

 To improve organization, divide the application logic across several screens or components:

 HomeScreen (overview of the menu)

 AddMenuScreen (management of menus)

 FilterScreen (filtering courses)

 Reusable functions were created by moving repetitive UI code.

 used a single menuItems array to streamline state handling.

4. Minor Enhancements

Price input fields now automatically display a numeric keyboard.

 To make it simple to remove menu items, a "Delete" button has been added next to each dish.

 Input validation has been added (e.g., name, course, and price must be filled out before adding).

 For improved reading, labels, spacing, and design have been updated.
