 # Video Streaming UI

A modern and responsive video streaming web application built with React.js and Tailwind CSS.

## Features

- Responsive desktop and mobile layout
- Sidebar navigation (expand/collapse)
- Category-based video filtering
- Search videos by title or channel name
- Horizontal scrolling categories
- Independent mobile and desktop headers
- Video card grid layout
- React Context API for global state management
- Optimized rendering using React.memo
- Clean and reusable component structure

---

 

## Technologies Used

- React.js
- Tailwind CSS
- React Icons
- Context API
- JavaScript (ES6+)




---

## Search Functionality

Users can search videos by:

- Video title
- Channel name

Search state is managed globally using Context API.

---

## Category Filtering

Videos can be filtered using category tags.

Example:

```js
tags: ["Nature", "India", "Travel"]
```

Selecting a category displays all videos containing that tag.

---

## State Management

### SidebarContext

Manages:

- Sidebar open/close state

### SearchContext

Manages:

- Search query
- Search updates across components

---

## Responsive Design

### Desktop

- Expanded header
- Expandable sidebar
- Grid video layout

### Mobile

- Mobile header
- Overlay sidebar
- Optimized controls

---

## Future Improvements

- Video detail page
- Routing with React Router
- API integration
- Infinite scrolling
- Dark mode
- User authentication
- Video upload functionality
- Watch history
- Recommended videos

---

 